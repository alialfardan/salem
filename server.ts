import 'dotenv/config';
import express from 'express';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';
import { createAuth } from './server/auth';

const PORT = Number(process.env.SERVER_PORT) || 3000;
const DATA_DIR = path.join(process.cwd(), 'data');
const UPLOADS_DIR = path.join(process.cwd(), 'public', 'uploads');
const PHOTOS_FILE = path.join(DATA_DIR, 'gallery-photos.json');
const PROGRAM_IMAGES_FILE = path.join(DATA_DIR, 'program-images.json');
const SITE_CONTENT_FILE = path.join(DATA_DIR, 'site-content.json');
const CERTIFICATES_FILE = path.join(DATA_DIR, 'certificates.json');

// Ensure necessary directories exist
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}
if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

// SVG is excluded on purpose: it can carry scripts.
const IMAGE_DATA_URL = /^data:image\/(png|jpe?g|webp|gif|avif|bmp);base64,/;
const PROGRAM_KEYS = [
  'childcare',
  'education',
  'economicEmpowerment',
  'womenProtection',
  'youthCommunity',
  'foodAid',
  'maternal',
  'childWelfare',
];

function isAcceptableImage(value: unknown): boolean {
  if (value === undefined || value === null) return true; // presence is checked per route
  return typeof value === 'string' && (!/^data:/i.test(value) || IMAGE_DATA_URL.test(value));
}

// Helper: Save Base64 Data URL to Disk in public/uploads
function saveBase64Image(dataUrl: string, prefix = 'photo'): string {
  try {
    const match = dataUrl.match(/^data:image\/([a-zA-Z0-9+]+);base64,(.+)$/);
    if (!match) {
      return dataUrl; // Not a base64 data url, return original url
    }
    const ext = match[1] === 'jpeg' ? 'jpg' : match[1];
    const base64Data = match[2];
    const filename = `${prefix}_${Date.now()}_${Math.random().toString(36).substring(2, 8)}.${ext}`;
    const filePath = path.join(UPLOADS_DIR, filename);
    fs.writeFileSync(filePath, Buffer.from(base64Data, 'base64'));
    return `/uploads/${filename}`;
  } catch (err) {
    console.error('Failed to save base64 image:', err);
    return dataUrl;
  }
}

// Helper: Read JSON safely
function readJsonFile<T>(filePath: string, fallback: T): T {
  try {
    if (fs.existsSync(filePath)) {
      const content = fs.readFileSync(filePath, 'utf-8');
      return JSON.parse(content);
    }
  } catch (err) {
    console.error(`Error reading ${filePath}:`, err);
  }
  return fallback;
}

// Helper: Write JSON safely
function writeJsonFile<T>(filePath: string, data: T): boolean {
  try {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
    return true;
  } catch (err) {
    console.error(`Error writing to ${filePath}:`, err);
    return false;
  }
}

async function startServer() {
  const app = express();

  // On Cloud Run the client address is the last X-Forwarded-For entry.
  if (process.env.K_SERVICE) app.set('trust proxy', 1);

  // Authentication runs before the large body parser, so anonymous callers
  // cannot make the server buffer big uploads.
  const auth = createAuth();
  app.use('/api/admin', auth.router);
  app.use('/api', auth.requireAdminForWrites);

  // Increase payload limit for image uploads
  app.use(express.json({ limit: '50mb' }));

  app.use('/api', (req, res, next) => {
    const body = req.body || {};
    const images = [body.imageUrl, body.logoDataUrl];
    if (Array.isArray(body.photos)) images.push(...body.photos.map((p: any) => p?.imageUrl));
    if (!images.every(isAcceptableImage)) {
      return res.status(400).json({ success: false, message: 'Unsupported image type' });
    }
    next();
  });

  // Serve static uploaded files
  app.use('/uploads', express.static(UPLOADS_DIR));

  // ----------------------------------------------------
  // API Routes
  // ----------------------------------------------------

  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  // GET /api/photos: Fetch all gallery photos
  app.get('/api/photos', (req, res) => {
    const photos = readJsonFile(PHOTOS_FILE, []);
    res.json({ success: true, photos });
  });

  // POST /api/photos: Add a new photo (saves base64 to /uploads)
  app.post('/api/photos', (req, res) => {
    try {
      const photo = req.body;
      if (!photo || !photo.imageUrl) {
        return res.status(400).json({ success: false, message: 'Invalid photo data' });
      }

      // Convert base64 data url to stored local file if needed
      let finalImageUrl = photo.imageUrl;
      if (photo.imageUrl.startsWith('data:image/')) {
        finalImageUrl = saveBase64Image(photo.imageUrl, 'gallery');
      }

      const newPhoto = {
        ...photo,
        id: photo.id || `photo-${Date.now()}`,
        imageUrl: finalImageUrl,
        isUserUploaded: true,
      };

      const photos = readJsonFile<any[]>(PHOTOS_FILE, []);
      // Prepend so newly uploaded photos appear at the top of the gallery
      photos.unshift(newPhoto);
      writeJsonFile(PHOTOS_FILE, photos);

      res.status(201).json({ success: true, photo: newPhoto });
    } catch (err) {
      console.error('Error saving photo:', err);
      res.status(500).json({ success: false, message: 'Internal server error' });
    }
  });

  // PUT /api/photos/:id: Update/Rename photo details (Title, description, category, location)
  app.put('/api/photos/:id', (req, res) => {
    try {
      const photoId = req.params.id;
      const { title, description, category, location, date } = req.body;
      const photos = readJsonFile<any[]>(PHOTOS_FILE, []);
      const index = photos.findIndex((p) => p.id === photoId);

      if (index === -1) {
        return res.status(404).json({ success: false, message: 'Photo not found' });
      }

      photos[index] = {
        ...photos[index],
        title: title !== undefined ? title : photos[index].title,
        description: description !== undefined ? description : photos[index].description,
        category: category !== undefined ? category : photos[index].category,
        location: location !== undefined ? location : photos[index].location,
        date: date !== undefined ? date : photos[index].date,
      };

      writeJsonFile(PHOTOS_FILE, photos);
      res.json({ success: true, photo: photos[index], message: 'Photo updated successfully' });
    } catch (err) {
      console.error('Error updating photo:', err);
      res.status(500).json({ success: false, message: 'Failed to update photo' });
    }
  });

  // DELETE /api/photos/:id: Delete photo
  app.delete('/api/photos/:id', (req, res) => {
    try {
      const photoId = req.params.id;
      const photos = readJsonFile<any[]>(PHOTOS_FILE, []);
      const targetPhoto = photos.find((p) => p.id === photoId);

      // Optionally remove file if it's in /uploads
      if (targetPhoto && targetPhoto.imageUrl && targetPhoto.imageUrl.startsWith('/uploads/')) {
        const localPath = path.join(UPLOADS_DIR, path.basename(targetPhoto.imageUrl));
        if (fs.existsSync(localPath)) {
          try {
            fs.unlinkSync(localPath);
          } catch (e) {
            console.warn('Failed to delete file on disk:', e);
          }
        }
      }

      const filtered = photos.filter((p) => p.id !== photoId);
      writeJsonFile(PHOTOS_FILE, filtered);

      res.json({ success: true, message: 'Photo deleted' });
    } catch (err) {
      console.error('Error deleting photo:', err);
      res.status(500).json({ success: false, message: 'Failed to delete photo' });
    }
  });

  // POST /api/photos/clear-uploaded: Delete all user-uploaded photos
  app.post('/api/photos/clear-uploaded', (req, res) => {
    try {
      const photos = readJsonFile<any[]>(PHOTOS_FILE, []);
      const cleanPhotos = photos.filter(
        (p) => !p.isUserUploaded && !p.imageUrl?.startsWith('/uploads/') && !p.imageUrl?.startsWith('data:')
      );

      // Clean all files in public/uploads directory
      if (fs.existsSync(UPLOADS_DIR)) {
        const files = fs.readdirSync(UPLOADS_DIR);
        for (const file of files) {
          if (file.startsWith('gallery_') || file.startsWith('photo_') || file.startsWith('sync_')) {
            try {
              fs.unlinkSync(path.join(UPLOADS_DIR, file));
            } catch (e) {
              console.warn('Failed to delete upload file:', file, e);
            }
          }
        }
      }

      writeJsonFile(PHOTOS_FILE, cleanPhotos);
      res.json({ success: true, photos: cleanPhotos, message: 'All uploaded photos deleted successfully' });
    } catch (err) {
      console.error('Error clearing uploaded photos:', err);
      res.status(500).json({ success: false, message: 'Failed to clear uploaded photos' });
    }
  });

  // POST /api/photos/sync: Bulk sync photos from client (e.g. from local storage)
  app.post('/api/photos/sync', (req, res) => {
    try {
      const incomingPhotos = req.body.photos;
      if (!Array.isArray(incomingPhotos)) {
        return res.status(400).json({ success: false, message: 'Expected array of photos' });
      }

      const existingPhotos = readJsonFile<any[]>(PHOTOS_FILE, []);
      const existingIds = new Set(existingPhotos.map((p) => p.id));
      let addedCount = 0;

      for (const p of incomingPhotos) {
        if (!existingIds.has(p.id)) {
          let finalUrl = p.imageUrl;
          if (p.imageUrl && p.imageUrl.startsWith('data:image/')) {
            finalUrl = saveBase64Image(p.imageUrl, 'sync');
          }
          existingPhotos.unshift({
            ...p,
            imageUrl: finalUrl,
            isUserUploaded: true,
          });
          existingIds.add(p.id);
          addedCount++;
        }
      }

      if (addedCount > 0) {
        writeJsonFile(PHOTOS_FILE, existingPhotos);
      }

      res.json({ success: true, photos: existingPhotos, addedCount });
    } catch (err) {
      console.error('Error syncing photos:', err);
      res.status(500).json({ success: false, message: 'Failed to sync photos' });
    }
  });

  // GET /api/program-images: Fetch program cover photos
  app.get('/api/program-images', (req, res) => {
    const programImages = readJsonFile(PROGRAM_IMAGES_FILE, {
      childcare: 'https://images.unsplash.com/photo-1489710437720-ebb67ec84dd2?auto=format&fit=crop&w=1200&q=80',
      education: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80',
      economicEmpowerment: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1200&q=80',
      womenProtection: 'https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?auto=format&fit=crop&w=1200&q=80',
      youthCommunity: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1200&q=80',
      foodAid: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1200&q=80',
      maternal: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1200&q=80',
      childWelfare: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80',
    });
    res.json({ success: true, programImages });
  });

  // POST /api/program-images: Update program cover photo
  app.post('/api/program-images', (req, res) => {
    try {
      const { programKey, imageUrl } = req.body;
      if (!PROGRAM_KEYS.includes(programKey) || !imageUrl) {
        return res.status(400).json({ success: false, message: 'Invalid data' });
      }

      let finalUrl = imageUrl;
      if (imageUrl.startsWith('data:image/')) {
        finalUrl = saveBase64Image(imageUrl, `program_${programKey}`);
      }

      const current = readJsonFile<any>(PROGRAM_IMAGES_FILE, {});
      current[programKey] = finalUrl;
      writeJsonFile(PROGRAM_IMAGES_FILE, current);

      res.json({ success: true, programImages: current });
    } catch (err) {
      console.error('Error updating program image:', err);
      res.status(500).json({ success: false, message: 'Failed to update program image' });
    }
  });

  // GET /api/site-content: Fetch editable text and metrics
  app.get('/api/site-content', (req, res) => {
    const content = readJsonFile<any>(SITE_CONTENT_FILE, {});
    res.json({ success: true, content });
  });

  // POST /api/site-content: Update editable text and metrics
  app.post('/api/site-content', (req, res) => {
    try {
      const updates = req.body;
      const current = readJsonFile<any>(SITE_CONTENT_FILE, {});
      const merged = { ...current, ...updates };
      writeJsonFile(SITE_CONTENT_FILE, merged);
      res.json({ success: true, content: merged });
    } catch (err) {
      console.error('Error updating site content:', err);
      res.status(500).json({ success: false, message: 'Failed to update site content' });
    }
  });

  // GET /api/certificates: Fetch all certificates
  app.get('/api/certificates', (req, res) => {
    const certificates = readJsonFile<any[]>(CERTIFICATES_FILE, []);
    res.json({ success: true, certificates });
  });

  // POST /api/certificates: Upload new certificate (Admin)
  app.post('/api/certificates', (req, res) => {
    try {
      const cert = req.body;
      if (!cert || !cert.imageUrl) {
        return res.status(400).json({ success: false, message: 'Invalid certificate data' });
      }

      let finalImageUrl = cert.imageUrl;
      if (cert.imageUrl.startsWith('data:image/')) {
        finalImageUrl = saveBase64Image(cert.imageUrl, 'cert');
      }

      const newCert = {
        id: cert.id || `cert-${Date.now()}`,
        title: cert.title || 'Official Certificate',
        issuer: cert.issuer || 'Official Authority',
        issueDate: cert.issueDate || new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
        registrationNumber: cert.registrationNumber || '',
        imageUrl: finalImageUrl,
        description: cert.description || '',
        isUserUploaded: true,
        createdAt: new Date().toISOString(),
      };

      const certs = readJsonFile<any[]>(CERTIFICATES_FILE, []);
      certs.unshift(newCert);
      writeJsonFile(CERTIFICATES_FILE, certs);

      res.status(201).json({ success: true, certificate: newCert });
    } catch (err) {
      console.error('Error saving certificate:', err);
      res.status(500).json({ success: false, message: 'Failed to save certificate' });
    }
  });

  // DELETE /api/certificates/:id: Delete certificate (Admin)
  app.delete('/api/certificates/:id', (req, res) => {
    try {
      const certId = req.params.id;
      const certs = readJsonFile<any[]>(CERTIFICATES_FILE, []);
      const targetCert = certs.find((c) => c.id === certId);

      if (targetCert && targetCert.imageUrl && targetCert.imageUrl.startsWith('/uploads/')) {
        const localPath = path.join(UPLOADS_DIR, path.basename(targetCert.imageUrl));
        if (fs.existsSync(localPath)) {
          try {
            fs.unlinkSync(localPath);
          } catch (e) {
            console.warn('Failed to delete file on disk:', e);
          }
        }
      }

      const filtered = certs.filter((c) => c.id !== certId);
      writeJsonFile(CERTIFICATES_FILE, filtered);

      res.json({ success: true, message: 'Certificate deleted successfully' });
    } catch (err) {
      console.error('Error deleting certificate:', err);
      res.status(500).json({ success: false, message: 'Failed to delete certificate' });
    }
  });

  // GET /api/logo: Retrieve current custom logo path
  app.get('/api/logo', (req, res) => {
    const logoFile = path.join(process.cwd(), 'public', 'logo1.jpeg');
    const logoInfoFile = path.join(DATA_DIR, 'logo-info.json');
    const info = readJsonFile<{ logoUrl: string }>(logoInfoFile, {
      logoUrl: fs.existsSync(logoFile) ? '/logo1.jpeg' : '/logo.svg',
    });
    res.json({ success: true, logoUrl: info.logoUrl });
  });

  // POST /api/logo: Update official logo (accepts base64 data url from uploaded file)
  app.post('/api/logo', (req, res) => {
    try {
      const { logoDataUrl } = req.body;
      if (!logoDataUrl) {
        return res.status(400).json({ success: false, message: 'Missing logoDataUrl' });
      }

      // Save directly as public/logo1.jpeg so /logo1.jpeg is immediately accessible
      const publicLogo1Path = path.join(process.cwd(), 'public', 'logo1.jpeg');
      let base64Data = logoDataUrl;
      const match = logoDataUrl.match(/^data:image\/([a-zA-Z0-9+]+);base64,(.+)$/);
      if (match) {
        base64Data = match[2];
      }
      fs.writeFileSync(publicLogo1Path, Buffer.from(base64Data, 'base64'));

      // Also save in data/logo-info.json
      const logoInfoFile = path.join(DATA_DIR, 'logo-info.json');
      writeJsonFile(logoInfoFile, { logoUrl: '/logo1.jpeg', updatedAt: new Date().toISOString() });

      res.json({ success: true, logoUrl: '/logo1.jpeg' });
    } catch (err) {
      console.error('Error saving custom logo:', err);
      res.status(500).json({ success: false, message: 'Failed to save logo' });
    }
  });

  // Direct route for /logo1.jpeg and /logo.jpeg (serves uploaded file or exact SVG replica)
  app.get(['/logo1.jpeg', '/logo.jpeg'], (req, res) => {
    const customPath1 = path.join(process.cwd(), 'public', 'logo1.jpeg');
    const customPath2 = path.join(process.cwd(), 'public', 'logo.jpeg');
    if (fs.existsSync(customPath1)) {
      return res.sendFile(customPath1);
    }
    if (fs.existsSync(customPath2)) {
      return res.sendFile(customPath2);
    }
    return res.sendFile(path.join(process.cwd(), 'public', 'logo.svg'));
  });

  // ----------------------------------------------------
  // Vite Middleware & Static Serving
  // ----------------------------------------------------

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT} with persistence enabled`);
  });
}

startServer();
