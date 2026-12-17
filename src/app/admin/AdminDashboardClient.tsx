'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  LayoutDashboard,
  FileEdit,
  Utensils,
  Image as ImageIcon,
  Video,
  Inbox,
  LogOut,
  ExternalLink,
  Plus,
  Trash2,
  Edit,
  Save,
  CheckCircle,
  AlertCircle,
  Phone,
  MessageCircle,
  Calendar,
  Users,
  Search,
  Upload,
  Eye,
  RefreshCw,
} from 'lucide-react';
import {
  BusinessInfo,
  CateringService,
  GalleryItem,
  VideoItem,
  CustomerEnquiry,
  GalleryCategory,
  EnquiryStatus,
} from '@/types';

type ActiveTab = 'overview' | 'content' | 'services' | 'gallery' | 'videos' | 'enquiries';

export default function AdminDashboardClient() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('overview');
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [saveStatus, setSaveStatus] = useState<string | null>(null);

  // Data states
  const [businessInfo, setBusinessInfo] = useState<BusinessInfo | null>(null);
  const [services, setServices] = useState<CateringService[]>([]);
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [videos, setVideos] = useState<VideoItem[]>([]);
  const [enquiries, setEnquiries] = useState<CustomerEnquiry[]>([]);

  // Modals & form state
  const [serviceModalOpen, setServiceModalOpen] = useState(false);
  const [editingService, setEditingService] = useState<CateringService | null>(null);
  const [imageModalOpen, setImageModalOpen] = useState(false);
  const [editingImage, setEditingImage] = useState<GalleryItem | null>(null);
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [editingVideo, setEditingVideo] = useState<VideoItem | null>(null);

  // Filters
  const [enquiryFilter, setEnquiryFilter] = useState<string>('all');
  const [galleryFilter, setGalleryFilter] = useState<string>('All');
  const [uploadingFile, setUploadingFile] = useState(false);

  const redirectToLogin = useCallback(() => {
    setIsAuthorized(false);
    window.location.replace('/admin/login');
  }, []);

  // Check auth and load data
  useEffect(() => {
    let isMounted = true;

    async function init() {
      try {
        const authRes = await fetch('/api/auth/me', { cache: 'no-store' });
        if (!authRes.ok) {
          redirectToLogin();
          return;
        }

        if (isMounted) {
          setIsAuthorized(true);
        }
        await fetchAllData();
      } catch (err) {
        redirectToLogin();
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    init();

    const handlePageShow = (event: PageTransitionEvent) => {
      if (event.persisted) {
        init();
      }
    };

    window.addEventListener('pageshow', handlePageShow);
    return () => {
      isMounted = false;
      window.removeEventListener('pageshow', handlePageShow);
    };
  }, [redirectToLogin]);

  const fetchAllData = async () => {
    try {
      const [bRes, sRes, gRes, vRes, eRes] = await Promise.all([
        fetch('/api/business', { cache: 'no-store' }),
        fetch('/api/services', { cache: 'no-store' }),
        fetch('/api/gallery', { cache: 'no-store' }),
        fetch('/api/videos', { cache: 'no-store' }),
        fetch('/api/enquiries', { cache: 'no-store' }),
      ]);

      if (bRes.ok) setBusinessInfo(await bRes.json());
      if (sRes.ok) setServices(await sRes.json());
      if (gRes.ok) setGallery(await gRes.json());
      if (vRes.ok) setVideos(await vRes.json());
      if (eRes.ok) setEnquiries(await eRes.json());
    } catch (err) {
      console.error('Error fetching admin data:', err);
    }
  };

  const showNotification = (msg: string) => {
    setSaveStatus(msg);
    setTimeout(() => setSaveStatus(null), 3500);
  };

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST', cache: 'no-store' });
    redirectToLogin();
  };

  // 1. Business Content Save
  const handleSaveBusinessInfo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!businessInfo) return;
    try {
      const res = await fetch('/api/business', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(businessInfo),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        if (res.status === 401) {
          redirectToLogin();
          return;
        }
        throw new Error(err.error || 'Failed to save business info');
      }
      const updated = await res.json();
      setBusinessInfo(updated);
      showNotification('Content & images updated live on website!');
    } catch (err: any) {
      alert(err.message || 'Failed to save business info');
    }
  };

  // 2. Services Actions
  const handleSaveService = async (serviceData: any) => {
    try {
      const res = editingService
        ? await fetch(`/api/services/${editingService.id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(serviceData),
          })
        : await fetch('/api/services', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(serviceData),
          });
      if (!res.ok) {
        if (res.status === 401) {
          redirectToLogin();
          return;
        }
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || 'Error saving service');
      }
      showNotification(editingService ? 'Service updated successfully!' : 'New service added successfully!');
      setServiceModalOpen(false);
      setEditingService(null);
      await fetchAllData();
    } catch (err: any) {
      alert(err.message || 'Error saving service');
    }
  };

  const handleDeleteService = async (id: string) => {
    if (!confirm('Are you sure you want to delete this catering service?')) return;
    try {
      const res = await fetch(`/api/services/${id}`, { method: 'DELETE' });
      if (res.ok) {
        showNotification('Service deleted');
        await fetchAllData();
      }
    } catch (err) {
      alert('Failed to delete service');
    }
  };

  // 3. Gallery Actions
  const handleSaveGalleryItem = async (itemData: any) => {
    try {
      const res = editingImage
        ? await fetch(`/api/gallery/${editingImage.id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(itemData),
          })
        : await fetch('/api/gallery', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(itemData),
          });
      if (!res.ok) {
        if (res.status === 401) {
          redirectToLogin();
          return;
        }
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || 'Error saving gallery item');
      }
      showNotification(editingImage ? 'Gallery photo updated' : 'New photo added to gallery');
      setImageModalOpen(false);
      setEditingImage(null);
      await fetchAllData();
    } catch (err: any) {
      alert(err.message || 'Error saving gallery item');
    }
  };

  const handleDeleteGalleryItem = async (id: string) => {
    if (!confirm('Are you sure you want to remove this image from the gallery?')) return;
    try {
      const res = await fetch(`/api/gallery/${id}`, { method: 'DELETE' });
      if (!res.ok) {
        if (res.status === 401) {
          redirectToLogin();
          return;
        }
        throw new Error('Failed to delete image');
      }
      showNotification('Image deleted');
      await fetchAllData();
    } catch (err: any) {
      alert(err.message || 'Failed to delete image');
    }
  };

  // 4. Video Actions
  const handleSaveVideoItem = async (vidData: any) => {
    try {
      const res = editingVideo
        ? await fetch(`/api/videos/${editingVideo.id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(vidData),
          })
        : await fetch('/api/videos', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(vidData),
          });
      if (!res.ok) {
        if (res.status === 401) {
          redirectToLogin();
          return;
        }
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || 'Error saving video');
      }
      showNotification(editingVideo ? 'Video details updated' : 'New video added to archive');
      setVideoModalOpen(false);
      setEditingVideo(null);
      await fetchAllData();
    } catch (err: any) {
      alert(err.message || 'Error saving video');
    }
  };

  const handleDeleteVideoItem = async (id: string) => {
    if (!confirm('Are you sure you want to delete this event video?')) return;
    try {
      const res = await fetch(`/api/videos/${id}`, { method: 'DELETE' });
      if (!res.ok) {
        if (res.status === 401) {
          redirectToLogin();
          return;
        }
        throw new Error('Failed to delete video');
      }
      showNotification('Video deleted');
      await fetchAllData();
    } catch (err: any) {
      alert(err.message || 'Failed to delete video');
    }
  };

  // 5. Enquiry Actions
  const handleUpdateEnquiryStatus = async (id: string, newStatus: EnquiryStatus, notes?: string) => {
    try {
      const res = await fetch(`/api/enquiries/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus, adminNotes: notes }),
      });
      if (res.ok) {
        showNotification(`Status updated to ${newStatus}`);
        await fetchAllData();
      }
    } catch (err) {
      alert('Failed to update status');
    }
  };

  const handleDeleteEnquiry = async (id: string) => {
    if (!confirm('Are you sure you want to delete this customer enquiry?')) return;
    try {
      const res = await fetch(`/api/enquiries/${id}`, { method: 'DELETE' });
      if (res.ok) {
        showNotification('Enquiry deleted');
        await fetchAllData();
      }
    } catch (err) {
      alert('Failed to delete enquiry');
    }
  };

  // File Upload Helper
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, callback: (url: string) => void) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingFile(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Upload failed');

      callback(data.url);
      showNotification('File uploaded successfully!');
    } catch (err: any) {
      alert(err.message || 'Error uploading file');
    } finally {
      setUploadingFile(false);
    }
  };

  // Auto-persist single Business Info media change immediately to main page
  const persistBusinessMedia = async (key: keyof BusinessInfo, url: string) => {
    setBusinessInfo((prev) => (prev ? { ...prev, [key]: url } : prev));
    try {
      const res = await fetch('/api/business', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ [key]: url }),
      });
      if (res.ok) {
        const updated = await res.json();
        setBusinessInfo(updated);
        showNotification('Photo updated and now live on main page!');
      }
    } catch (err) {
      console.error('Failed to auto-save media:', err);
    }
  };

  if (isLoading || !isAuthorized) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center text-emerald-700 font-serif">
        <div className="text-center space-y-3">
          <RefreshCw className="w-8 h-8 animate-spin mx-auto text-emerald-600" />
          <p className="text-sm uppercase tracking-widest">
            {isLoading ? 'Verifying Admin Session...' : 'Redirecting to Login...'}
          </p>
        </div>
      </div>
    );
  }

  // Filtered lists
  const filteredEnquiries = enquiryFilter === 'all'
    ? enquiries
    : enquiries.filter((e) => e.status === enquiryFilter);

  const filteredGallery = galleryFilter === 'All'
    ? gallery
    : gallery.filter((g) => g.category === galleryFilter);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Top Admin Navbar */}
      <header className="bg-[#0d241b] border-b border-emerald-400/20 px-6 py-3.5 flex items-center justify-between sticky top-0 z-30 shadow-md">
        <div className="flex items-center space-x-4">
          <div className="relative h-10 px-2 py-0.5 bg-white rounded-full flex items-center justify-center shadow-sm">
            <Image
              src="/images/kr-logo-transparent.png"
              alt="KR Catering Service Logo"
              width={60}
              height={40}
              className="h-9 w-auto object-contain"
            />
          </div>
          <div>
            <h1 className="font-sans text-lg font-bold text-white uppercase tracking-wide">
              {businessInfo?.brandName || 'KR Catering'} Admin
            </h1>
            <span className="text-[10px] text-blue-300 uppercase tracking-widest">
              Live Management Console
            </span>
          </div>
        </div>

        {/* Global Action Buttons */}
        <div className="flex items-center space-x-3">
          <Link
            href="/"
            target="_blank"
            className="flex items-center space-x-1.5 bg-blue-600 hover:bg-blue-500 text-white px-3.5 py-1.5 rounded-full text-xs font-serif uppercase tracking-wider font-bold transition-all shadow-sm"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>View Live Site</span>
            <ExternalLink className="w-3 h-3" />
          </Link>

          <button
            onClick={handleLogout}
            className="flex items-center space-x-1.5 text-white/80 hover:text-red-300 px-3 py-1.5 rounded-full text-xs font-serif uppercase tracking-wider transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </header>

      {/* Notification Toast */}
      {saveStatus && (
        <div className="fixed top-20 right-6 z-50 bg-emerald-700 text-white px-4 py-2.5 rounded-xl shadow-2xl font-serif text-xs font-bold uppercase tracking-wider flex items-center space-x-2 animate-bounce">
          <CheckCircle className="w-4 h-4 text-blue-300" />
          <span>{saveStatus}</span>
        </div>
      )}

      {/* Main Admin Body */}
      <div className="flex-1 flex flex-col md:flex-row">
        {/* Sidebar Tabs */}
        <aside className="w-full md:w-64 bg-white border-r border-emerald-900/10 p-4 space-y-1.5 shrink-0">
          {[
            { id: 'overview', label: 'Dashboard Overview', icon: LayoutDashboard },
            { id: 'content', label: 'Website CMS & Info', icon: FileEdit },
            { id: 'services', label: 'Catering Services', icon: Utensils, count: services.length },
            { id: 'gallery', label: 'Image Gallery', icon: ImageIcon, count: gallery.length },
            { id: 'videos', label: 'Video Gallery', icon: Video, count: videos.length },
            { id: 'enquiries', label: 'Customer Enquiries', icon: Inbox, count: enquiries.filter((e) => e.status === 'new').length },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as ActiveTab)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-serif uppercase tracking-wider transition-all ${
                  isActive
                    ? 'bg-emerald-700 text-white font-bold shadow-md'
                    : 'text-slate-700 hover:text-emerald-800 hover:bg-emerald-50'
                }`}
              >
                <div className="flex items-center space-x-2.5">
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </div>
                {tab.count !== undefined && tab.count > 0 && (
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded-full ${
                      isActive
                        ? 'bg-white text-emerald-800 font-bold'
                        : tab.id === 'enquiries'
                        ? 'bg-red-500 text-white font-bold'
                        : 'bg-emerald-100 text-emerald-800'
                    }`}
                  >
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </aside>

        {/* Content Pane */}
        <main className="flex-1 p-6 sm:p-8 max-w-6xl overflow-y-auto">
          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-8 animate-fadeIn">
              <div>
                <h2 className="font-sans text-2xl font-bold text-slate-900">
                  Welcome to KR Catering Dashboard
                </h2>
                <p className="text-xs text-slate-600 font-light mt-1">
                  Overview of website metrics, real-time customer requests, and catering operations.
                </p>
              </div>

              {/* Stats Cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-5 rounded-2xl bg-white border border-emerald-900/10 shadow-sm space-y-1">
                  <span className="text-[10px] uppercase font-serif tracking-widest text-emerald-700 font-bold">
                    Total Services
                  </span>
                  <div className="text-3xl font-serif font-bold text-slate-900">{services.length}</div>
                  <span className="text-[10px] text-slate-500">Catering occasions</span>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-emerald-900/10 shadow-sm space-y-1">
                  <span className="text-[10px] uppercase font-serif tracking-widest text-emerald-700 font-bold">
                    Gallery Photos
                  </span>
                  <div className="text-3xl font-serif font-bold text-slate-900">{gallery.length}</div>
                  <span className="text-[10px] text-slate-500">Food & event pictures</span>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-emerald-900/10 shadow-sm space-y-1">
                  <span className="text-[10px] uppercase font-serif tracking-widest text-emerald-700 font-bold">
                    Event Videos
                  </span>
                  <div className="text-3xl font-serif font-bold text-slate-900">{videos.length}</div>
                  <span className="text-[10px] text-slate-500">Live kitchen & banquets</span>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-emerald-900/10 shadow-sm space-y-1">
                  <span className="text-[10px] uppercase font-serif tracking-widest text-emerald-700 font-bold">
                    Total Enquiries
                  </span>
                  <div className="text-3xl font-serif font-bold text-emerald-gradient">
                    {enquiries.length}
                  </div>
                  <span className="text-[10px] text-emerald-700 font-semibold">
                    {enquiries.filter((e) => e.status === 'new').length} New Pending
                  </span>
                </div>
              </div>

              {/* Recent Enquiries Section */}
              <div className="p-6 rounded-2xl bg-white border border-emerald-900/10 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-lg text-slate-900 font-normal">
                    Recent Customer Enquiries
                  </h3>
                  <button
                    onClick={() => setActiveTab('enquiries')}
                    className="text-xs uppercase font-serif text-emerald-700 hover:underline font-bold"
                  >
                    View All Enquiries →
                  </button>
                </div>

                <div className="space-y-3">
                  {enquiries.slice(0, 4).map((enq) => (
                    <div
                      key={enq.id}
                      className="p-4 rounded-xl bg-slate-50 border border-emerald-900/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
                    >
                      <div>
                        <div className="flex items-center space-x-2">
                          <span className="font-serif font-semibold text-slate-900">{enq.name}</span>
                          <span className="text-[10px] font-mono text-emerald-700 font-bold">{enq.phone}</span>
                          <span
                            className={`text-[9px] uppercase px-2 py-0.5 rounded-full font-serif ${
                              enq.status === 'new'
                                ? 'bg-red-100 text-red-700 border border-red-300'
                                : enq.status === 'confirmed'
                                ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                                : 'bg-blue-100 text-blue-800 border border-blue-300'
                            }`}
                          >
                            {enq.status}
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 mt-0.5">
                          {enq.eventType} • Date: {enq.eventDate} • {enq.guestsCount} Guests
                        </p>
                      </div>

                      <div className="flex items-center space-x-2">
                        <a
                          href={`tel:${enq.phone}`}
                          className="p-2 rounded-lg bg-white border border-emerald-900/10 text-emerald-700 hover:bg-emerald-50"
                          title="Call Customer"
                        >
                          <Phone className="w-3.5 h-3.5" />
                        </a>
                        <a
                          href={`https://wa.me/91${enq.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
                            `Hello ${enq.name}, thank you for contacting Kamalapriya Catering regarding your ${enq.eventType} on ${enq.eventDate}.`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700"
                          title="Reply on WhatsApp"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: WEBSITE CMS & INFO */}
          {activeTab === 'content' && businessInfo && (
            <form onSubmit={handleSaveBusinessInfo} className="space-y-6 animate-fadeIn">
              <div className="flex items-center justify-between pb-4 border-b border-emerald-900/10">
                <div>
                  <h2 className="font-serif text-2xl font-normal text-slate-900">
                    Website Content & Business Information
                  </h2>
                  <p className="text-xs text-slate-600 font-light mt-1">
                    Manage business name, contact person, phone, WhatsApp, address, hero slogans, and about story.
                  </p>
                </div>
                <button
                  type="submit"
                  className="bg-emerald-700 hover:bg-emerald-800 text-white font-serif text-xs uppercase tracking-widest font-bold px-6 py-2.5 rounded-full flex items-center space-x-1.5 shadow-md"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Content</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div className="space-y-1.5">
                  <label className="block text-xs uppercase font-serif tracking-wider text-emerald-800 font-semibold">
                    Business Name
                  </label>
                  <input
                    type="text"
                    value={businessInfo.name}
                    onChange={(e) => setBusinessInfo({ ...businessInfo, name: e.target.value })}
                    className="w-full bg-white border border-emerald-900/15 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs uppercase font-serif tracking-wider text-emerald-800 font-semibold">
                    Brand Name
                  </label>
                  <input
                    type="text"
                    value={businessInfo.brandName}
                    onChange={(e) => setBusinessInfo({ ...businessInfo, brandName: e.target.value })}
                    className="w-full bg-white border border-emerald-900/15 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs uppercase font-serif tracking-wider text-emerald-800 font-semibold">
                    Contact Name
                  </label>
                  <input
                    type="text"
                    value={businessInfo.contactName || 'Raja'}
                    onChange={(e) => setBusinessInfo({ ...businessInfo, contactName: e.target.value })}
                    className="w-full bg-white border border-emerald-900/15 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label className="block text-xs uppercase font-serif tracking-wider text-emerald-800 font-semibold">
                    Booking Phone Number
                  </label>
                  <input
                    type="text"
                    value={businessInfo.phone}
                    onChange={(e) => setBusinessInfo({ ...businessInfo, phone: e.target.value })}
                    className="w-full bg-white border border-emerald-900/15 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs uppercase font-serif tracking-wider text-emerald-800 font-semibold">
                    WhatsApp Enquiry Number
                  </label>
                  <input
                    type="text"
                    value={businessInfo.whatsapp}
                    onChange={(e) => setBusinessInfo({ ...businessInfo, whatsapp: e.target.value })}
                    className="w-full bg-white border border-emerald-900/15 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs uppercase font-serif tracking-wider text-emerald-800 font-semibold">
                  Tagline
                </label>
                <input
                  type="text"
                  value={businessInfo.tagline}
                  onChange={(e) => setBusinessInfo({ ...businessInfo, tagline: e.target.value })}
                  className="w-full bg-white border border-emerald-900/15 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label className="block text-xs uppercase font-serif tracking-wider text-emerald-800 font-semibold">
                    Address
                  </label>
                  <input
                    type="text"
                    value={businessInfo.address}
                    onChange={(e) => setBusinessInfo({ ...businessInfo, address: e.target.value })}
                    className="w-full bg-white border border-emerald-900/15 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs uppercase font-serif tracking-wider text-emerald-800 font-semibold">
                    Landmark
                  </label>
                  <input
                    type="text"
                    value={businessInfo.landmark}
                    onChange={(e) => setBusinessInfo({ ...businessInfo, landmark: e.target.value })}
                    className="w-full bg-white border border-emerald-900/15 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs uppercase font-serif tracking-wider text-emerald-800 font-semibold">
                  Hero Headline (About Heading)
                </label>
                <input
                  type="text"
                  value={businessInfo.heroHeadline}
                  onChange={(e) => setBusinessInfo({ ...businessInfo, heroHeadline: e.target.value })}
                  className="w-full bg-white border border-emerald-900/15 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs uppercase font-serif tracking-wider text-emerald-800 font-semibold">
                  Hero Subheadline
                </label>
                <textarea
                  rows={2}
                  value={businessInfo.heroSubheadline}
                  onChange={(e) => setBusinessInfo({ ...businessInfo, heroSubheadline: e.target.value })}
                  className="w-full bg-white border border-emerald-900/15 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs uppercase font-serif tracking-wider text-emerald-800 font-semibold">
                  Hero Background Video URL / Upload MP4
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={businessInfo.heroVideoUrl || '/videos/kp-catering-video-6.mp4'}
                    onChange={(e) => setBusinessInfo({ ...businessInfo, heroVideoUrl: e.target.value })}
                    className="w-full bg-white border border-emerald-900/15 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-emerald-500"
                  />
                  <label className="bg-emerald-50 hover:bg-emerald-700 hover:text-white text-emerald-800 border border-emerald-500/40 px-4 py-2.5 rounded-xl cursor-pointer text-xs font-sans font-bold flex items-center shrink-0">
                    <Upload className="w-3.5 h-3.5 mr-1.5" />
                    <span>{uploadingFile ? 'Uploading...' : 'Upload Video'}</span>
                    <input
                      type="file"
                      accept="video/mp4,video/*"
                      className="hidden"
                      onChange={(e) =>
                        handleFileUpload(e, (url) => persistBusinessMedia('heroVideoUrl', url))
                      }
                    />
                  </label>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs uppercase font-serif tracking-wider text-emerald-800 font-semibold">
                  About Us Story
                </label>
                <textarea
                  rows={4}
                  value={businessInfo.aboutStory}
                  onChange={(e) => setBusinessInfo({ ...businessInfo, aboutStory: e.target.value })}
                  className="w-full bg-white border border-emerald-900/15 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-emerald-500"
                />
              </div>

              {/* Site Photos Manager (Logo, Owner, About Section Photos) */}
              <div className="p-5 rounded-2xl bg-emerald-50/50 border border-emerald-900/15 space-y-4">
                <h3 className="font-sans text-sm font-bold text-emerald-900 uppercase tracking-wide">
                  Website Brand &amp; Section Images (Visible Immediately After Saving)
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {[
                    { key: 'logoUrl', label: 'Header & Footer Logo', fallback: '/images/kr-logo-transparent.png' },
                    { key: 'ownerImageUrl', label: 'Owner / Founder Photo (Contact Section)', fallback: '/images/Owner.jpeg' },
                    { key: 'aboutPrimaryImage', label: 'About Section Main Feast Photo', fallback: '/images/banana-leaf-feast.jpg' },
                    { key: 'aboutSecondaryImage', label: 'About Section Tiffin Photo', fallback: '/images/tiffin-reception.jpg' },
                  ].map((field) => {
                    const currentVal = (businessInfo as any)[field.key] || field.fallback;
                    return (
                      <div key={field.key} className="bg-white p-3.5 rounded-xl border border-emerald-900/10 space-y-2.5">
                        <label className="block text-xs font-sans font-bold text-slate-800">
                          {field.label}
                        </label>
                        <div className="flex items-center gap-3">
                          <div className="relative w-16 h-14 rounded-lg overflow-hidden border border-emerald-900/15 bg-slate-50 shrink-0">
                            <Image src={currentVal} alt={field.label} fill className="object-cover" />
                          </div>
                          <div className="flex-1 flex flex-col gap-1.5">
                            <input
                              type="text"
                              value={currentVal}
                              onChange={(e) =>
                                setBusinessInfo({ ...businessInfo, [field.key]: e.target.value })
                              }
                              className="w-full bg-slate-50 border border-emerald-900/15 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 focus:outline-none focus:border-emerald-500"
                            />
                            <label className="inline-flex items-center justify-center bg-emerald-700 hover:bg-emerald-800 text-white px-3 py-1 rounded-lg cursor-pointer text-xs font-sans font-semibold w-fit">
                              <Upload className="w-3 h-3 mr-1" />
                              <span>{uploadingFile ? 'Uploading...' : 'Change Image'}</span>
                              <input
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={(e) =>
                                  handleFileUpload(e, (url) =>
                                    persistBusinessMedia(field.key as keyof BusinessInfo, url)
                                  )
                                }
                              />
                            </label>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  type="submit"
                  className="bg-emerald-700 hover:bg-emerald-800 text-white font-serif text-xs uppercase tracking-widest font-bold px-8 py-3 rounded-full flex items-center space-x-2 shadow-lg"
                >
                  <Save className="w-4 h-4" />
                  <span>Update All Content</span>
                </button>
              </div>
            </form>
          )}

          {/* TAB 3: SERVICES MANAGEMENT */}
          {activeTab === 'services' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="flex items-center justify-between pb-4 border-b border-emerald-900/10">
                <div>
                  <h2 className="font-serif text-2xl font-normal text-slate-900">
                    Catering Services Management
                  </h2>
                  <p className="text-xs text-slate-600 font-light mt-1">
                    Add, edit, reorder or upload service photography.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setEditingService(null);
                    setServiceModalOpen(true);
                  }}
                  className="bg-emerald-700 hover:bg-emerald-800 text-white font-serif text-xs uppercase tracking-widest font-bold px-5 py-2.5 rounded-full flex items-center space-x-1.5 shadow-sm"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add New Service</span>
                </button>
              </div>

              {/* Service Cards */}
              <div className="space-y-4">
                {services.map((srv) => (
                  <div
                    key={srv.id}
                    className="p-5 rounded-2xl bg-white border border-emerald-900/10 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-5 hover:border-emerald-500/40 transition-colors"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="relative w-20 h-16 rounded-xl overflow-hidden bg-slate-100 shrink-0 border border-emerald-900/10">
                        <Image src={srv.image} alt={srv.title} fill className="object-cover" />
                      </div>
                      <div>
                        <div className="flex items-center space-x-2">
                          <span className="font-serif font-bold text-slate-900 text-lg">
                            {srv.title}
                          </span>
                          {srv.badge && (
                            <span className="text-[10px] uppercase font-serif bg-emerald-100 border border-emerald-300 text-emerald-800 px-2.5 py-0.5 rounded-full font-semibold">
                              {srv.badge}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-600 line-clamp-1 max-w-xl font-light mt-0.5">
                          {srv.description}
                        </p>
                        <span className="text-[10px] text-emerald-700 font-serif font-semibold">
                          Capacity: {srv.guestCapacity} • Order: #{srv.order}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3 shrink-0">
                      <button
                        onClick={() => {
                          setEditingService(srv);
                          setServiceModalOpen(true);
                        }}
                        className="p-2 rounded-lg bg-slate-50 hover:bg-emerald-700 hover:text-white text-emerald-700 border border-emerald-900/10 transition-colors"
                        title="Edit Service"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteService(srv.id)}
                        className="p-2 rounded-lg bg-slate-50 hover:bg-red-600 hover:text-white text-red-600 border border-emerald-900/10 transition-colors"
                        title="Delete Service"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: IMAGE GALLERY MANAGEMENT */}
          {activeTab === 'gallery' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="flex items-center justify-between pb-4 border-b border-emerald-900/10">
                <div>
                  <h2 className="font-serif text-2xl font-normal text-slate-900">
                    Food & Event Gallery Management
                  </h2>
                  <p className="text-xs text-slate-600 font-light mt-1">
                    Upload high-resolution photography, categorize, and showcase signature dishes.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setEditingImage(null);
                    setImageModalOpen(true);
                  }}
                  className="bg-emerald-700 hover:bg-emerald-800 text-white font-serif text-xs uppercase tracking-widest font-bold px-5 py-2.5 rounded-full flex items-center space-x-1.5 shadow-sm"
                >
                  <Plus className="w-4 h-4" />
                  <span>Upload Image</span>
                </button>
              </div>

              {/* Category Filter */}
              <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none">
                {[
                  'All',
                  'Wedding Catering',
                  'Traditional South Indian Food',
                  'Vegetarian Food',
                  'Non-Vegetarian Food',
                  'Birthday Events',
                  'Engagement Functions',
                  'Corporate Events',
                  'Food Arrangements and Decorations',
                ].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setGalleryFilter(cat)}
                    className={`whitespace-nowrap px-3 py-1 rounded-full text-xs font-serif ${
                      galleryFilter === cat
                        ? 'bg-emerald-700 text-white font-bold'
                        : 'bg-white border border-emerald-900/10 text-slate-700 hover:text-emerald-800'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Image Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {filteredGallery.map((img) => (
                  <div
                    key={img.id}
                    className="group relative rounded-xl overflow-hidden bg-white border border-emerald-900/10 shadow-md aspect-[4/3]"
                  >
                    <Image src={img.image} alt={img.title} fill className="object-cover" />
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity p-3 flex flex-col justify-between">
                      <span className="text-[10px] text-blue-300 font-serif">{img.category}</span>
                      <div>
                        <h4 className="font-serif text-xs font-bold text-white line-clamp-1">
                          {img.title}
                        </h4>
                        <div className="flex items-center space-x-2 mt-2">
                          <button
                            onClick={() => {
                              setEditingImage(img);
                              setImageModalOpen(true);
                            }}
                            className="p-1.5 rounded-lg bg-emerald-600 text-white"
                            title="Edit"
                          >
                            <Edit className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteGalleryItem(img.id)}
                            className="p-1.5 rounded-lg bg-red-600 text-white"
                            title="Delete"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: VIDEO MANAGEMENT */}
          {activeTab === 'videos' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="flex items-center justify-between pb-4 border-b border-emerald-900/10">
                <div>
                  <h2 className="font-serif text-2xl font-normal text-slate-900">
                    Video Gallery Management
                  </h2>
                  <p className="text-xs text-slate-600 font-light mt-1">
                    Manage direct MP4 catering videos and YouTube event links.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setEditingVideo(null);
                    setVideoModalOpen(true);
                  }}
                  className="bg-emerald-700 hover:bg-emerald-800 text-white font-serif text-xs uppercase tracking-widest font-bold px-5 py-2.5 rounded-full flex items-center space-x-1.5 shadow-sm"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Video</span>
                </button>
              </div>

              {/* Video List */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {videos.map((vid) => (
                  <div
                    key={vid.id}
                    className="p-5 rounded-2xl bg-white border border-emerald-900/10 shadow-sm space-y-3"
                  >
                    <div className="relative aspect-video rounded-xl overflow-hidden bg-black border border-emerald-900/10">
                      {vid.videoUrl.includes('youtube') ? (
                        <div className="w-full h-full flex items-center justify-center text-xs text-white">
                          YouTube Video: {vid.videoUrl}
                        </div>
                      ) : (
                        <video src={vid.videoUrl} controls preload="metadata" className="w-full h-full object-cover" />
                      )}
                    </div>

                    <div className="flex items-start justify-between">
                      <div>
                        <span className="text-[10px] uppercase font-serif tracking-widest text-emerald-700 font-bold">
                          {vid.category}
                        </span>
                        <h4 className="font-serif text-base font-medium text-slate-900">
                          {vid.title}
                        </h4>
                        <p className="text-xs text-slate-600 line-clamp-2 font-light mt-0.5">
                          {vid.description}
                        </p>
                      </div>

                      <div className="flex items-center space-x-2 shrink-0 ml-3">
                        <button
                          onClick={() => {
                            setEditingVideo(vid);
                            setVideoModalOpen(true);
                          }}
                          className="p-2 rounded-lg bg-slate-50 text-emerald-700 hover:bg-emerald-700 hover:text-white border border-emerald-900/10"
                          title="Edit"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteVideoItem(vid.id)}
                          className="p-2 rounded-lg bg-slate-50 text-red-600 hover:bg-red-600 hover:text-white border border-emerald-900/10"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 6: CUSTOMER ENQUIRIES */}
          {activeTab === 'enquiries' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-emerald-900/10">
                <div>
                  <h2 className="font-serif text-2xl font-normal text-slate-900">
                    Customer Enquiries & Bookings
                  </h2>
                  <p className="text-xs text-slate-600 font-light mt-1">
                    Manage incoming catering requests, track status, and contact customers.
                  </p>
                </div>

                {/* Filter Tabs */}
                <div className="flex items-center space-x-1.5 overflow-x-auto scrollbar-none">
                  {['all', 'new', 'contacted', 'confirmed', 'completed', 'archived'].map((status) => (
                    <button
                      key={status}
                      onClick={() => setEnquiryFilter(status)}
                      className={`px-3 py-1.5 rounded-full text-xs font-serif uppercase tracking-wider ${
                        enquiryFilter === status
                          ? 'bg-emerald-700 text-white font-bold'
                          : 'bg-white border border-emerald-900/10 text-slate-700 hover:text-emerald-800'
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </div>

              {/* Enquiry Cards */}
              <div className="space-y-4">
                {filteredEnquiries.map((enq) => (
                  <div
                    key={enq.id}
                    className="p-6 rounded-2xl bg-white border border-emerald-900/10 shadow-sm space-y-4 hover:border-emerald-500/40 transition-colors"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-emerald-900/10 pb-3">
                      <div>
                        <div className="flex items-center space-x-3">
                          <h3 className="font-serif text-lg font-bold text-slate-900">{enq.name}</h3>
                          <span className="text-xs font-mono text-emerald-700 font-bold">📞 {enq.phone}</span>
                          {enq.email && <span className="text-xs text-slate-500">✉️ {enq.email}</span>}
                        </div>
                        <span className="text-xs text-slate-500">
                          Submitted: {new Date(enq.createdAt).toLocaleDateString()} at{' '}
                          {new Date(enq.createdAt).toLocaleTimeString()}
                        </span>
                      </div>

                      {/* Status Selector */}
                      <div className="flex items-center space-x-2">
                        <span className="text-[10px] uppercase font-serif text-slate-500">
                          Status:
                        </span>
                        <select
                          value={enq.status}
                          onChange={(e) =>
                            handleUpdateEnquiryStatus(enq.id, e.target.value as EnquiryStatus)
                          }
                          className="bg-slate-50 border border-emerald-600/30 text-slate-900 text-xs font-serif rounded-lg px-2.5 py-1.5 focus:outline-none"
                        >
                          <option value="new">🔴 New</option>
                          <option value="contacted">🟡 Contacted</option>
                          <option value="confirmed">🟢 Confirmed</option>
                          <option value="completed">⚪ Completed</option>
                          <option value="archived">📁 Archived</option>
                        </select>
                      </div>
                    </div>

                    {/* Event Info Details */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-serif bg-slate-50 p-3.5 rounded-xl border border-emerald-900/10">
                      <div>
                        <span className="text-slate-500 block text-[10px]">Celebration Type</span>
                        <span className="text-emerald-800 font-semibold">{enq.eventType}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 block text-[10px]">Event Date</span>
                        <span className="text-slate-900 font-semibold">{enq.eventDate}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 block text-[10px]">Guest Count</span>
                        <span className="text-slate-900 font-semibold">{enq.guestsCount} Guests</span>
                      </div>
                      <div>
                        <span className="text-slate-500 block text-[10px]">Location</span>
                        <span className="text-slate-900 font-semibold">Puducherry</span>
                      </div>
                    </div>

                    {/* Customer Message */}
                    {enq.message && (
                      <div className="text-xs text-slate-700 font-light bg-emerald-50/50 p-3 rounded-lg border border-emerald-900/10">
                        <strong className="text-emerald-800 font-serif">Customer Note:</strong> {enq.message}
                      </div>
                    )}

                    {/* Direct Contact Actions */}
                    <div className="flex items-center justify-between pt-2">
                      <div className="flex items-center space-x-3">
                        <a
                          href={`tel:${enq.phone}`}
                          className="flex items-center space-x-1.5 text-xs font-serif bg-slate-50 hover:bg-emerald-700 hover:text-white text-emerald-800 border border-emerald-600/30 px-3.5 py-1.5 rounded-full transition-colors"
                        >
                          <Phone className="w-3.5 h-3.5" />
                          <span>Call Customer</span>
                        </a>

                        <a
                          href={`https://wa.me/91${enq.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
                            `Hello ${enq.name}, Greetings from Kamalapriya Catering! We received your enquiry for ${enq.eventType} on ${enq.eventDate}. We would love to discuss your custom menu!`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center space-x-1.5 text-xs font-serif bg-emerald-600 hover:bg-emerald-700 text-white border border-emerald-500 px-3.5 py-1.5 rounded-full transition-colors"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          <span>Chat on WhatsApp</span>
                        </a>
                      </div>

                      <button
                        onClick={() => handleDeleteEnquiry(enq.id)}
                        className="text-xs text-red-600 hover:text-red-700 font-serif underline"
                      >
                        Delete Enquiry
                      </button>
                    </div>
                  </div>
                ))}

                {filteredEnquiries.length === 0 && (
                  <div className="text-center py-16 text-slate-400 font-serif text-sm">
                    No enquiries found under {enquiryFilter}.
                  </div>
                )}
              </div>
            </div>
          )}
        </main>
      </div>

      {/* SERVICE MODAL */}
      {serviceModalOpen && (
        <ServiceFormModal
          isOpen={serviceModalOpen}
          onClose={() => {
            setServiceModalOpen(false);
            setEditingService(null);
          }}
          service={editingService}
          onSave={handleSaveService}
          onFileUpload={handleFileUpload}
          uploadingFile={uploadingFile}
        />
      )}

      {/* GALLERY IMAGE MODAL */}
      {imageModalOpen && (
        <GalleryFormModal
          isOpen={imageModalOpen}
          onClose={() => {
            setImageModalOpen(false);
            setEditingImage(null);
          }}
          item={editingImage}
          onSave={handleSaveGalleryItem}
          onFileUpload={handleFileUpload}
          uploadingFile={uploadingFile}
        />
      )}

      {/* VIDEO MODAL */}
      {videoModalOpen && (
        <VideoFormModal
          isOpen={videoModalOpen}
          onClose={() => {
            setVideoModalOpen(false);
            setEditingVideo(null);
          }}
          video={editingVideo}
          onSave={handleSaveVideoItem}
          onFileUpload={handleFileUpload}
          uploadingFile={uploadingFile}
        />
      )}
    </div>
  );
}

// 1. Service Form Modal Component
function ServiceFormModal({
  isOpen,
  onClose,
  service,
  onSave,
  onFileUpload,
  uploadingFile,
}: {
  isOpen: boolean;
  onClose: () => void;
  service: CateringService | null;
  onSave: (data: any) => void;
  onFileUpload: (e: any, cb: (url: string) => void) => void;
  uploadingFile: boolean;
}) {
  const [formData, setFormData] = useState({
    title: service?.title || '',
    slug: service?.slug || '',
    badge: service?.badge || '',
    guestCapacity: service?.guestCapacity || '100 to 2,000+ Guests',
    image: service?.image || '/images/banana-leaf-feast.jpg',
    description: service?.description || '',
    longDescription: service?.longDescription || '',
    order: service?.order || 1,
    features: service?.features?.join('\n') || '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      ...formData,
      slug: formData.slug || formData.title.toLowerCase().replace(/[^a-z0-9]/g, '-'),
      features: formData.features
        .split('\n')
        .map((f) => f.trim())
        .filter(Boolean),
      sampleMenu: service?.sampleMenu || [
        {
          category: 'Signature Courses',
          items: ['Authentic Delicacy 1', 'Authentic Delicacy 2', 'Traditional Sweet'],
        },
      ],
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white border border-emerald-500/30 rounded-2xl p-6 sm:p-8 max-w-lg w-full space-y-4 my-8 shadow-2xl">
        <h3 className="font-serif text-xl font-bold text-slate-900">
          {service ? 'Edit Catering Service' : 'Add New Service'}
        </h3>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs uppercase font-serif text-emerald-800 font-semibold mb-1">
              Service Title *
            </label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full bg-slate-50 border border-emerald-900/15 rounded-lg px-3 py-2 text-sm text-slate-900"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs uppercase font-serif text-emerald-800 font-semibold mb-1">
                Badge (e.g. Signature Specialty)
              </label>
              <input
                type="text"
                value={formData.badge}
                onChange={(e) => setFormData({ ...formData, badge: e.target.value })}
                className="w-full bg-slate-50 border border-emerald-900/15 rounded-lg px-3 py-2 text-sm text-slate-900"
              />
            </div>
            <div>
              <label className="block text-xs uppercase font-serif text-emerald-800 font-semibold mb-1">
                Capacity
              </label>
              <input
                type="text"
                value={formData.guestCapacity}
                onChange={(e) => setFormData({ ...formData, guestCapacity: e.target.value })}
                className="w-full bg-slate-50 border border-emerald-900/15 rounded-lg px-3 py-2 text-sm text-slate-900"
              />
            </div>
          </div>

          {/* Image Upload / URL */}
          <div>
            <label className="block text-xs uppercase font-serif text-emerald-800 font-semibold mb-1">
              Service Image URL or Upload File
            </label>
            <div className="flex gap-2 mb-2">
              <input
                type="text"
                required
                value={formData.image}
                onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                className="w-full bg-slate-50 border border-emerald-900/15 rounded-lg px-3 py-2 text-xs text-slate-900"
              />
              <label className="bg-emerald-50 hover:bg-emerald-700 hover:text-white text-emerald-800 border border-emerald-500/40 px-3 py-2 rounded-lg cursor-pointer text-xs font-serif flex items-center shrink-0">
                <Upload className="w-3.5 h-3.5 mr-1" />
                <span>{uploadingFile ? 'Uploading...' : 'Browse'}</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => onFileUpload(e, (url) => setFormData({ ...formData, image: url }))}
                />
              </label>
            </div>
            {formData.image && (
              <div className="relative h-24 w-full rounded-lg overflow-hidden border border-emerald-900/10">
                <Image src={formData.image} alt="Preview" fill className="object-cover" />
              </div>
            )}
          </div>

          <div>
            <label className="block text-xs uppercase font-serif text-emerald-800 font-semibold mb-1">
              Short Description *
            </label>
            <textarea
              rows={2}
              required
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full bg-slate-50 border border-emerald-900/15 rounded-lg px-3 py-2 text-xs text-slate-900"
            />
          </div>

          <div>
            <label className="block text-xs uppercase font-serif text-emerald-800 font-semibold mb-1">
              Key Features (One per line)
            </label>
            <textarea
              rows={3}
              value={formData.features}
              onChange={(e) => setFormData({ ...formData, features: e.target.value })}
              className="w-full bg-slate-50 border border-emerald-900/15 rounded-lg px-3 py-2 text-xs text-slate-900"
            />
          </div>

          <div className="flex justify-end space-x-3 pt-3 border-t border-emerald-900/10">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-full text-xs uppercase font-serif text-slate-600 hover:text-slate-900"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-emerald-700 hover:bg-emerald-800 text-white px-6 py-2 rounded-full text-xs font-serif uppercase tracking-wider font-bold shadow-md"
            >
              Save Service
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// 2. Gallery Form Modal Component
function GalleryFormModal({
  isOpen,
  onClose,
  item,
  onSave,
  onFileUpload,
  uploadingFile,
}: {
  isOpen: boolean;
  onClose: () => void;
  item: GalleryItem | null;
  onSave: (data: any) => void;
  onFileUpload: (e: any, cb: (url: string) => void) => void;
  uploadingFile: boolean;
}) {
  const [formData, setFormData] = useState({
    title: item?.title || '',
    category: (item?.category || 'Wedding Catering') as GalleryCategory,
    image: item?.image || '',
    caption: item?.caption || '',
    isFeatured: item?.isFeatured || false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-white border border-emerald-500/30 rounded-2xl p-6 sm:p-8 max-w-md w-full space-y-4 shadow-2xl">
        <h3 className="font-serif text-xl font-bold text-slate-900">
          {item ? 'Edit Gallery Photo' : 'Upload Gallery Photo'}
        </h3>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs uppercase font-serif text-emerald-800 font-semibold mb-1">
              Title / Dish Name *
            </label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full bg-slate-50 border border-emerald-900/15 rounded-lg px-3 py-2 text-sm text-slate-900"
            />
          </div>

          <div>
            <label className="block text-xs uppercase font-serif text-emerald-800 font-semibold mb-1">
              Category *
            </label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value as GalleryCategory })}
              className="w-full bg-slate-50 border border-emerald-900/15 rounded-lg px-3 py-2 text-xs text-slate-900"
            >
              <option value="Wedding Catering">Wedding Catering</option>
              <option value="Traditional South Indian Food">Traditional South Indian Food</option>
              <option value="Vegetarian Food">Vegetarian Food</option>
              <option value="Non-Vegetarian Food">Non-Vegetarian Food</option>
              <option value="Birthday Events">Birthday Events</option>
              <option value="Engagement Functions">Engagement Functions</option>
              <option value="Corporate Events">Corporate Events</option>
              <option value="Food Arrangements and Decorations">Food Arrangements and Decorations</option>
            </select>
          </div>

          <div>
            <label className="block text-xs uppercase font-serif text-emerald-800 font-semibold mb-1">
              Image URL or Upload *
            </label>
            <div className="flex gap-2 mb-2">
              <input
                type="text"
                required
                value={formData.image}
                onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                className="w-full bg-slate-50 border border-emerald-900/15 rounded-lg px-3 py-2 text-xs text-slate-900"
              />
              <label className="bg-emerald-50 hover:bg-emerald-700 hover:text-white text-emerald-800 border border-emerald-500/40 px-3 py-2 rounded-lg cursor-pointer text-xs font-serif flex items-center shrink-0">
                <Upload className="w-3.5 h-3.5 mr-1" />
                <span>{uploadingFile ? 'Uploading...' : 'Browse'}</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => onFileUpload(e, (url) => setFormData({ ...formData, image: url }))}
                />
              </label>
            </div>
            {formData.image && (
              <div className="relative h-28 w-full rounded-lg overflow-hidden border border-emerald-900/10">
                <Image src={formData.image} alt="Preview" fill className="object-cover" />
              </div>
            )}
          </div>

          <div>
            <label className="block text-xs uppercase font-serif text-emerald-800 font-semibold mb-1">
              Description / Caption
            </label>
            <textarea
              rows={2}
              value={formData.caption}
              onChange={(e) => setFormData({ ...formData, caption: e.target.value })}
              className="w-full bg-slate-50 border border-emerald-900/15 rounded-lg px-3 py-2 text-xs text-slate-900"
            />
          </div>

          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="isFeatured"
              checked={formData.isFeatured}
              onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })}
              className="accent-emerald-600"
            />
            <label htmlFor="isFeatured" className="text-xs text-slate-700 font-serif">
              Feature on Homepage Showcase
            </label>
          </div>

          <div className="flex justify-end space-x-3 pt-3 border-t border-emerald-900/10">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-full text-xs uppercase font-serif text-slate-600 hover:text-slate-900"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-emerald-700 hover:bg-emerald-800 text-white px-6 py-2 rounded-full text-xs font-serif uppercase tracking-wider font-bold shadow-md"
            >
              Save Photo
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// 3. Video Form Modal Component
function VideoFormModal({
  isOpen,
  onClose,
  video,
  onSave,
  onFileUpload,
  uploadingFile,
}: {
  isOpen: boolean;
  onClose: () => void;
  video: VideoItem | null;
  onSave: (data: any) => void;
  onFileUpload: (e: any, cb: (url: string) => void) => void;
  uploadingFile: boolean;
}) {
  const [formData, setFormData] = useState({
    title: video?.title || '',
    description: video?.description || '',
    category: video?.category || 'Wedding Catering',
    videoUrl: video?.videoUrl || '',
    isLocal: video?.isLocal ?? true,
    isYoutube: video?.isYoutube ?? false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const isYt = formData.videoUrl.includes('youtube') || formData.videoUrl.includes('youtu.be');
    onSave({
      ...formData,
      isYoutube: isYt,
      isLocal: !isYt,
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-white border border-emerald-500/30 rounded-2xl p-6 sm:p-8 max-w-md w-full space-y-4 shadow-2xl">
        <h3 className="font-serif text-xl font-bold text-slate-900">
          {video ? 'Edit Event Video' : 'Add Event Video'}
        </h3>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs uppercase font-serif text-emerald-800 font-semibold mb-1">
              Video Title *
            </label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full bg-slate-50 border border-emerald-900/15 rounded-lg px-3 py-2 text-sm text-slate-900"
            />
          </div>

          <div>
            <label className="block text-xs uppercase font-serif text-emerald-800 font-semibold mb-1">
              Category
            </label>
            <input
              type="text"
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="w-full bg-slate-50 border border-emerald-900/15 rounded-lg px-3 py-2 text-xs text-slate-900"
            />
          </div>

          <div>
            <label className="block text-xs uppercase font-serif text-emerald-800 font-semibold mb-1">
              Video URL (Direct MP4 or YouTube Link) *
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                required
                placeholder="/videos/... or https://youtube.com/..."
                value={formData.videoUrl}
                onChange={(e) => setFormData({ ...formData, videoUrl: e.target.value })}
                className="w-full bg-slate-50 border border-emerald-900/15 rounded-lg px-3 py-2 text-xs text-slate-900"
              />
              <label className="bg-emerald-50 hover:bg-emerald-700 hover:text-white text-emerald-800 border border-emerald-500/40 px-3 py-2 rounded-lg cursor-pointer text-xs font-serif flex items-center shrink-0">
                <Upload className="w-3.5 h-3.5 mr-1" />
                <span>{uploadingFile ? 'Uploading...' : 'Upload MP4'}</span>
                <input
                  type="file"
                  accept="video/mp4,video/*"
                  className="hidden"
                  onChange={(e) => onFileUpload(e, (url) => setFormData({ ...formData, videoUrl: url }))}
                />
              </label>
            </div>
          </div>

          <div>
            <label className="block text-xs uppercase font-serif text-emerald-800 font-semibold mb-1">
              Description
            </label>
            <textarea
              rows={2}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full bg-slate-50 border border-emerald-900/15 rounded-lg px-3 py-2 text-xs text-slate-900"
            />
          </div>

          <div className="flex justify-end space-x-3 pt-3 border-t border-emerald-900/10">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-full text-xs uppercase font-serif text-slate-600 hover:text-slate-900"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-emerald-700 hover:bg-emerald-800 text-white px-6 py-2 rounded-full text-xs font-serif uppercase tracking-wider font-bold shadow-md"
            >
              Save Video
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
