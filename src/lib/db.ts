import fs from 'fs';
import path from 'path';
import { DatabaseSchema, BusinessInfo, CateringService, GalleryItem, VideoItem, CustomerEnquiry, EnquiryStatus } from '@/types';
import { initialData } from './initialData';

const DATA_DIR = path.join(process.cwd(), 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');

// Memory cache fallback
let memoryDb: DatabaseSchema | null = null;

export function getDb(): DatabaseSchema {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }

    if (fs.existsSync(DB_FILE)) {
      const raw = fs.readFileSync(DB_FILE, 'utf-8');
      const parsed = JSON.parse(raw) as DatabaseSchema;
      memoryDb = parsed;
      return parsed;
    } else {
      // First time initialization
      fs.writeFileSync(DB_FILE, JSON.stringify(initialData, null, 2), 'utf-8');
      memoryDb = initialData;
      return initialData;
    }
  } catch (error) {
    console.warn('Error reading from filesystem db, using memory cache:', error);
    if (!memoryDb) {
      memoryDb = initialData;
    }
    return memoryDb;
  }
}

export function saveDb(data: DatabaseSchema): boolean {
  try {
    memoryDb = data;
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
    return true;
  } catch (error) {
    console.error('Error saving db to filesystem:', error);
    return false;
  }
}

// Business Info
export function getBusinessInfo(): BusinessInfo {
  const db = getDb();
  return db.businessInfo;
}

export function updateBusinessInfo(info: Partial<BusinessInfo>): BusinessInfo {
  const db = getDb();
  db.businessInfo = { ...db.businessInfo, ...info };
  saveDb(db);
  return db.businessInfo;
}

// Services
export function getServices(): CateringService[] {
  const db = getDb();
  return db.services.sort((a, b) => a.order - b.order);
}

export function getServiceBySlug(slug: string): CateringService | undefined {
  const db = getDb();
  return db.services.find((s) => s.slug === slug || s.id === slug);
}

export function createService(serviceData: Omit<CateringService, 'id'>): CateringService {
  const db = getDb();
  const id = 'srv-' + Date.now();
  const newService: CateringService = {
    ...serviceData,
    id,
    order: serviceData.order ?? db.services.length + 1
  };
  db.services.push(newService);
  saveDb(db);
  return newService;
}

export function updateService(id: string, updates: Partial<CateringService>): CateringService | null {
  const db = getDb();
  const index = db.services.findIndex((s) => s.id === id);
  if (index === -1) return null;
  db.services[index] = { ...db.services[index], ...updates };
  saveDb(db);
  return db.services[index];
}

export function deleteService(id: string): boolean {
  const db = getDb();
  const initialLength = db.services.length;
  db.services = db.services.filter((s) => s.id !== id);
  if (db.services.length !== initialLength) {
    saveDb(db);
    return true;
  }
  return false;
}

// Gallery
export function getGallery(): GalleryItem[] {
  const db = getDb();
  return db.gallery;
}

export function createGalleryItem(item: Omit<GalleryItem, 'id' | 'createdAt'>): GalleryItem {
  const db = getDb();
  const newItem: GalleryItem = {
    ...item,
    id: 'gal-' + Date.now(),
    createdAt: new Date().toISOString()
  };
  db.gallery.unshift(newItem);
  saveDb(db);
  return newItem;
}

export function updateGalleryItem(id: string, updates: Partial<GalleryItem>): GalleryItem | null {
  const db = getDb();
  const index = db.gallery.findIndex((g) => g.id === id);
  if (index === -1) return null;
  db.gallery[index] = { ...db.gallery[index], ...updates };
  saveDb(db);
  return db.gallery[index];
}

export function deleteGalleryItem(id: string): boolean {
  const db = getDb();
  const initialLen = db.gallery.length;
  db.gallery = db.gallery.filter((g) => g.id !== id);
  if (db.gallery.length !== initialLen) {
    saveDb(db);
    return true;
  }
  return false;
}

// Videos
export function getVideos(): VideoItem[] {
  const db = getDb();
  return db.videos;
}

export function createVideoItem(item: Omit<VideoItem, 'id' | 'createdAt'>): VideoItem {
  const db = getDb();
  const newItem: VideoItem = {
    ...item,
    id: 'vid-' + Date.now(),
    createdAt: new Date().toISOString()
  };
  db.videos.unshift(newItem);
  saveDb(db);
  return newItem;
}

export function updateVideoItem(id: string, updates: Partial<VideoItem>): VideoItem | null {
  const db = getDb();
  const index = db.videos.findIndex((v) => v.id === id);
  if (index === -1) return null;
  db.videos[index] = { ...db.videos[index], ...updates };
  saveDb(db);
  return db.videos[index];
}

export function deleteVideoItem(id: string): boolean {
  const db = getDb();
  const initialLen = db.videos.length;
  db.videos = db.videos.filter((v) => v.id !== id);
  if (db.videos.length !== initialLen) {
    saveDb(db);
    return true;
  }
  return false;
}

// Enquiries
export function getEnquiries(): CustomerEnquiry[] {
  const db = getDb();
  return [...db.enquiries].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export function createEnquiry(enquiry: Omit<CustomerEnquiry, 'id' | 'status' | 'createdAt'>): CustomerEnquiry {
  const db = getDb();
  const newEnquiry: CustomerEnquiry = {
    ...enquiry,
    id: 'enq-' + Date.now(),
    status: 'new',
    createdAt: new Date().toISOString()
  };
  db.enquiries.unshift(newEnquiry);
  saveDb(db);
  return newEnquiry;
}

export function updateEnquiryStatus(id: string, status: EnquiryStatus, adminNotes?: string): CustomerEnquiry | null {
  const db = getDb();
  const index = db.enquiries.findIndex((e) => e.id === id);
  if (index === -1) return null;
  db.enquiries[index].status = status;
  if (adminNotes !== undefined) {
    db.enquiries[index].adminNotes = adminNotes;
  }
  saveDb(db);
  return db.enquiries[index];
}

export function deleteEnquiry(id: string): boolean {
  const db = getDb();
  const initialLen = db.enquiries.length;
  db.enquiries = db.enquiries.filter((e) => e.id !== id);
  if (db.enquiries.length !== initialLen) {
    saveDb(db);
    return true;
  }
  return false;
}
