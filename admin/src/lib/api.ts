import type { AdminProfile, SalutationOption, TeamMember } from '../data/dashboardData';
import type { BlogPost, BlogStatus, UpsertBlogPayload } from '../types/blog';

export const API_BASE_URL = (
  (import.meta.env.VITE_API_BASE_URL as string | undefined) ||
  'http://localhost:4000'
).replace(/\/$/, '');

const TOKEN_STORAGE_KEY = 'artmedia_jwt_token';

export function getAuthToken(): string | null {
  try {
    return localStorage.getItem(TOKEN_STORAGE_KEY);
  } catch {
    return null;
  }
}

export function setAuthToken(token: string | null): void {
  try {
    if (token) {
      localStorage.setItem(TOKEN_STORAGE_KEY, token);
    } else {
      localStorage.removeItem(TOKEN_STORAGE_KEY);
    }
  } catch {
    // Ignore storage errors
  }
}

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

export async function request<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const token = getAuthToken();
  const headers = new Headers(options.headers);
  if (!headers.has('Content-Type') && options.body) {
    headers.set('Content-Type', 'application/json');
  }
  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  const res = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
    credentials: 'include',
    cache: 'no-store',
  });

  const data = (await res.json().catch(() => ({}))) as {
    error?: string;
    message?: string;
  } & T;

  if (!res.ok) {
    if (res.status === 401) {
      setAuthToken(null);
    }
    throw new ApiError(
      data.error || data.message || `Request failed (${res.status})`,
      res.status
    );
  }

  return data;
}

export interface ApiAdminUser {
  id: number;
  name: string;
  email: string;
  role: string;
  status: string;
  avatarUrl: string | null;
  salutation: string;
}

export function toAdminProfile(user: ApiAdminUser): AdminProfile {
  return {
    name: user.name,
    email: user.email,
    avatarUrl: user.avatarUrl ?? undefined,
    salutation: (user.salutation as SalutationOption) || "Sir/Ma'am",
  };
}

export async function loginAdmin(payload: {
  email: string;
  password: string;
  remember?: boolean;
}): Promise<{ token: string; user: ApiAdminUser }> {
  const data = await request<{ token: string; user: ApiAdminUser }>(
    '/api/auth/login',
    {
      method: 'POST',
      body: JSON.stringify(payload),
    }
  );
  setAuthToken(data.token);
  return data;
}

export async function signupAdmin(payload: {
  fullName: string;
  email: string;
  password: string;
}): Promise<{ message: string }> {
  return request<{ message: string }>('/api/auth/signup', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function logoutAdmin(): Promise<void> {
  setAuthToken(null);
  await request('/api/auth/logout', { method: 'POST' }).catch(() => undefined);
}

export async function fetchCurrentAdmin(): Promise<ApiAdminUser> {
  const data = await request<{ user: ApiAdminUser }>('/api/auth/me');
  return data.user;
}

export async function updateCurrentAdmin(payload: {
  name: string;
  avatarUrl?: string | null;
  salutation?: SalutationOption;
}): Promise<ApiAdminUser> {
  const data = await request<{ user: ApiAdminUser }>('/api/auth/me', {
    method: 'PATCH',
    body: JSON.stringify(payload),
  });
  return data.user;
}

export interface ApiTeamMember {
  id: string;
  name: string;
  email: string;
  role: TeamMember['role'];
  status: TeamMember['status'];
  avatarUrl?: string | null;
  lastActiveAt: string | null;
  createdAt: string;
}

export function formatRelativeTime(iso: string | null): string {
  if (!iso) return 'Awaiting approval';
  const diffMs = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diffMs / 60_000);
  if (mins < 2) return 'Online now';
  if (mins < 60) return `${mins} mins ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs} hr${hrs === 1 ? '' : 's'} ago`;
  const days = Math.floor(hrs / 24);
  return `${days} day${days === 1 ? '' : 's'} ago`;
}

export async function fetchTeamMembers(): Promise<ApiTeamMember[]> {
  const data = await request<{ members: ApiTeamMember[] }>('/api/admin/team');
  return data.members;
}

export async function approveTeamMember(
  id: string,
  role?: TeamMember['role']
): Promise<ApiTeamMember> {
  const data = await request<{ member: ApiTeamMember }>(
    `/api/admin/team/${id}/approve`,
    {
      method: 'PATCH',
      body: JSON.stringify(role ? { role } : {}),
    }
  );
  return data.member;
}

export async function updateTeamMemberRole(
  id: string,
  role: TeamMember['role']
): Promise<ApiTeamMember> {
  const data = await request<{ member: ApiTeamMember }>(
    `/api/admin/team/${id}/role`,
    {
      method: 'PATCH',
      body: JSON.stringify({ role }),
    }
  );
  return data.member;
}

export async function removeTeamMember(id: string): Promise<void> {
  await request(`/api/admin/team/${id}`, { method: 'DELETE' });
}

// Blogs & Media Uploads
export async function fetchAdminBlogs(filters?: {
  search?: string;
  status?: string;
  category?: string;
}): Promise<BlogPost[]> {
  const params = new URLSearchParams();
  if (filters?.search) params.set('search', filters.search);
  if (filters?.status && filters.status !== 'ALL') params.set('status', filters.status);
  if (filters?.category && filters.category !== 'ALL') {
    params.set('category', filters.category);
  }
  const qs = params.toString();
  const data = await request<{ blogs: BlogPost[] }>(
    `/api/admin/blogs${qs ? `?${qs}` : ''}`
  );
  return data.blogs;
}

export async function createAdminBlog(payload: UpsertBlogPayload): Promise<BlogPost> {
  const data = await request<{ blog: BlogPost }>('/api/admin/blogs', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
  return data.blog;
}

export async function updateAdminBlog(
  id: string,
  payload: UpsertBlogPayload
): Promise<BlogPost> {
  const data = await request<{ blog: BlogPost }>(`/api/admin/blogs/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
  return data.blog;
}

export async function updateAdminBlogStatus(
  id: string,
  status: BlogStatus
): Promise<BlogPost> {
  const data = await request<{ blog: BlogPost }>(
    `/api/admin/blogs/${id}/status`,
    {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    }
  );
  return data.blog;
}

export async function deleteAdminBlog(id: string): Promise<void> {
  await request(`/api/admin/blogs/${id}`, { method: 'DELETE' });
}

export async function uploadAdminMedia(
  file: File
): Promise<{ url: string; fileName: string }> {
  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Failed to read image file.'));
    reader.readAsDataURL(file);
  });

  try {
    const data = await request<{ url: string; fileName: string }>(
      '/api/admin/uploads',
      {
        method: 'POST',
        body: JSON.stringify({ dataUrl, fileName: file.name }),
      }
    );
    return data;
  } catch {
    // Fallback to instant local preview Data URL if API/R2 is offline
    return { url: dataUrl, fileName: file.name };
  }
}

export async function downloadApplicationCv(id: string): Promise<void> {
  const token = getAuthToken();
  const response = await fetch(API_BASE_URL + '/api/admin/website/applications/' + encodeURIComponent(id) + '/cv', {
    headers: token ? { Authorization: 'Bearer ' + token } : {},
    credentials: 'include', cache: 'no-store',
  });
  if (!response.ok) throw new ApiError('The CV could not be downloaded.', response.status);
  const url = URL.createObjectURL(await response.blob());
  const link = document.createElement('a');
  link.href = url;
  link.download = 'art-media-application.pdf';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
