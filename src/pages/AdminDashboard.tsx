import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, Users, Package, Eye, CheckCircle, XCircle, Star, TrendingUp, Download, Trash2, BadgeCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAuth } from '@/contexts/AuthContext';
import { supabase, formatNaira } from '@/lib/supabase';       // values
import type { Listing, Review, Profile } from '@/lib/supabase';         // types
import { toast } from 'sonner';

const STATUS_COLORS: Record<string, string> = {
  active: 'bg-green-100 text-green-700',
  sold: 'bg-gray-100 text-gray-600',
  paused: 'bg-yellow-100 text-yellow-700',
  pending: 'bg-orange-100 text-orange-700',
  rejected: 'bg-red-100 text-red-700',
};

export default function AdminDashboard() {
  const { user, profile } = useAuth();
  const navigate = useNavigate();
  const [listings, setListings] = useState<Listing[]>([]);
  const [users, setUsers] = useState<Profile[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [waitlist, setWaitlist] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [listingSearch, setListingSearch] = useState('');
  const [userSearch, setUserSearch] = useState('');
  const [listingFilter, setListingFilter] = useState('all');
  const [userFilter, setUserFilter] = useState('all');
  const [stats, setStats] = useState({ totalUsers: 0, totalListings: 0, activeListings: 0, totalMessages: 0 });

  useEffect(() => {
    if (!user) { navigate('/'); return; }
    if (profile && !profile.is_admin) { toast.error('Access denied. Admins only.'); navigate('/'); return; }
    if (profile?.is_admin) fetchAll();
  }, [user, profile]);

  const fetchAll = async () => {
    setLoading(true);
    const [listRes, userRes, revRes, waitRes, msgCount] = await Promise.all([
      supabase.from('listings').select('*, seller:profiles(full_name, phone), category:categories(name)').order('created_at', { ascending: false }),
      supabase.from('profiles').select('*').order('created_at', { ascending: false }),
      supabase.from('reviews').select('*, reviewer:profiles(full_name), seller:profiles!reviews_seller_id_fkey(full_name), listing:listings(title)').order('created_at', { ascending: false }),
      supabase.from('waitlist').select('*').order('created_at', { ascending: false }),
      supabase.from('messages').select('id', { count: 'exact', head: true }),
    ]);
    setListings((listRes.data as Listing[]) || []);
    setUsers((userRes.data as Profile[]) || []);
    setReviews((revRes.data as Review[]) || []);
    setWaitlist(waitRes.data || []);
    setStats({
      totalUsers: userRes.data?.length || 0,
      totalListings: listRes.data?.length || 0,
      activeListings: listRes.data?.filter((l: any) => l.status === 'active').length || 0,
      totalMessages: msgCount.count || 0,
    });
    setLoading(false);
  };

  const updateListingStatus = async (id: string, status: string) => {
    await supabase.from('listings').update({ status }).eq('id', id);
    setListings(prev => prev.map(l => l.id === id ? { ...l, status: status as any } : l));
    toast.success(`Listing ${status}`);
  };

  const toggleFeatured = async (id: string, current: boolean) => {
    await supabase.from('listings').update({ is_featured: !current }).eq('id', id);
    setListings(prev => prev.map(l => l.id === id ? { ...l, is_featured: !current } : l));
    toast.success(current ? 'Removed from featured' : 'Added to featured');
  };

  const adminDeleteListing = async (id: string) => {
    if (!confirm('Delete this listing permanently?')) return;
    await supabase.from('listings').delete().eq('id', id);
    setListings(prev => prev.filter(l => l.id !== id));
    toast.success('Listing deleted');
  };

  const verifyUser = async (id: string, current: boolean) => {
    await supabase.from('profiles').update({ is_verified: !current }).eq('id', id);
    setUsers(prev => prev.map(u => u.id === id ? { ...u, is_verified: !current } : u));
    toast.success(current ? 'User unverified' : 'User verified ✓');
  };

  const makeAdmin = async (id: string, current: boolean) => {
    if (!confirm(current ? 'Remove admin access?' : 'Grant admin access to this user?')) return;
    await supabase.from('profiles').update({ is_admin: !current }).eq('id', id);
    setUsers(prev => prev.map(u => u.id === id ? { ...u, is_admin: !current } : u));
    toast.success(current ? 'Admin access removed' : 'Admin access granted');
  };

  const deleteReview = async (id: string) => {
    if (!confirm('Delete this review?')) return;
    await supabase.from('reviews').delete().eq('id', id);
    setReviews(prev => prev.filter(r => r.id !== id));
    toast.success('Review deleted');
  };

  const exportWaitlist = () => {
    const csv = 'Email,Joined\n' + waitlist.map(w => `${w.email},${new Date(w.created_at).toLocaleDateString('en-NG')}`).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = 'tradehub-waitlist.csv'; a.click();
    toast.success('Waitlist exported!');
  };

  const filteredListings = listings.filter(l => {
    const matchSearch = !listingSearch || l.title.toLowerCase().includes(listingSearch.toLowerCase()) || (l.seller as any)?.full_name?.toLowerCase().includes(listingSearch.toLowerCase());
    const matchFilter = listingFilter === 'all' || l.status === listingFilter;
    return matchSearch && matchFilter;
  });

  const filteredUsers = users.filter(u => {
    const matchSearch = !userSearch || u.full_name?.toLowerCase().includes(userSearch.toLowerCase());
    const matchFilter = userFilter === 'all' || (userFilter === 'verified' && u.is_verified) || (userFilter === 'unverified' && !u.is_verified) || (userFilter === 'admins' && u.is_admin);
    return matchSearch && matchFilter;
  });

  if (!profile?.is_admin && profile !== null) return (
    <div className="min-h-screen bg-cream pt-32 flex items-center justify-center">
      <div className="text-center"><Shield className="w-16 h-16 text-red-400 mx-auto mb-4" /><h2 className="font-bold text-xl text-obsidian mb-2">Access Denied</h2><p className="text-warm-gray">You don't have admin privileges.</p></div>
    </div>
  );

  return (
    <div className="min-h-screen bg-cream pt-20">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 bg-gold rounded-2xl flex items-center justify-center"><Shield className="w-6 h-6 text-obsidian" /></div>
          <div><h1 className="text-2xl font-bold text-obsidian">Admin Dashboard</h1><p className="text-warm-gray text-sm">TradeHub Platform Control Panel</p></div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total Users', value: stats.totalUsers, icon: Users, color: 'text-blue-500' },
            { label: 'Total Listings', value: stats.totalListings, icon: Package, color: 'text-obsidian' },
            { label: 'Active Listings', value: stats.activeListings, icon: CheckCircle, color: 'text-green-500' },
            { label: 'Waitlist Emails', value: waitlist.length, icon: TrendingUp, color: 'text-gold' },
          ].map(({ label, value, icon: Icon, color }) => (
            <div key={label} className="bg-white rounded-2xl p-5 border border-light-gray">
              <Icon className={`w-7 h-7 ${color} mb-3`} />
              <p className="text-3xl font-bold text-obsidian">{value}</p>
              <p className="text-sm text-warm-gray">{label}</p>
            </div>
          ))}
        </div>

        <Tabs defaultValue="listings">
          <TabsList className="bg-white border border-light-gray rounded-2xl p-1 mb-6 flex-wrap gap-1 h-auto">
            <TabsTrigger value="listings" className="rounded-xl data-[state=active]:bg-obsidian data-[state=active]:text-gold gap-1.5"><Package className="w-4 h-4" /> Listings</TabsTrigger>
            <TabsTrigger value="users" className="rounded-xl data-[state=active]:bg-obsidian data-[state=active]:text-gold gap-1.5"><Users className="w-4 h-4" /> Users</TabsTrigger>
            <TabsTrigger value="reviews" className="rounded-xl data-[state=active]:bg-obsidian data-[state=active]:text-gold gap-1.5"><Star className="w-4 h-4" /> Reviews</TabsTrigger>
            <TabsTrigger value="waitlist" className="rounded-xl data-[state=active]:bg-obsidian data-[state=active]:text-gold gap-1.5"><TrendingUp className="w-4 h-4" /> Waitlist</TabsTrigger>
          </TabsList>

          {/* Listings Moderation */}
          <TabsContent value="listings">
            <div className="flex gap-3 mb-4 flex-wrap">
              <Input placeholder="Search listings or seller..." value={listingSearch} onChange={e => setListingSearch(e.target.value)} className="max-w-xs" />
              <div className="flex gap-2 flex-wrap">
                {['all', 'active', 'pending', 'paused', 'rejected', 'sold'].map(f => (
                  <button key={f} onClick={() => setListingFilter(f)} className={`px-3 py-1.5 rounded-full text-sm capitalize transition-all ${listingFilter === f ? 'bg-obsidian text-gold' : 'bg-white border border-light-gray text-warm-gray'}`}>{f}</button>
                ))}
              </div>
            </div>
            <p className="text-sm text-warm-gray mb-3">{filteredListings.length} listings</p>
            <div className="space-y-3">
              {filteredListings.map(l => (
                <div key={l.id} className="bg-white rounded-2xl p-4 border border-light-gray flex items-center gap-4">
                  <div className="w-14 h-14 rounded-xl overflow-hidden flex-shrink-0">
                    <img src={l.images?.[0] || '/images/listing-phone.jpg'} alt={l.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <p className="font-bold text-obsidian text-sm truncate">{l.title}</p>
                      <span className={`text-xs px-2 py-0.5 rounded-full capitalize font-medium ${STATUS_COLORS[l.status]}`}>{l.status}</span>
                      {l.is_featured && <span className="text-xs px-2 py-0.5 rounded-full bg-gold/20 text-gold font-medium">Featured</span>}
                    </div>
                    <p className="text-gold font-bold text-sm">{formatNaira(l.price)}</p>
                    <p className="text-xs text-warm-gray">by {(l.seller as any)?.full_name} · {l.state} · {new Date(l.created_at).toLocaleDateString('en-NG')}</p>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0 flex-wrap">
                    {l.status !== 'active' && <button onClick={() => updateListingStatus(l.id, 'active')} className="p-2 rounded-xl bg-green-50 text-green-600 hover:bg-green-100 transition-colors" title="Approve"><CheckCircle className="w-4 h-4" /></button>}
                    {l.status !== 'rejected' && <button onClick={() => updateListingStatus(l.id, 'rejected')} className="p-2 rounded-xl bg-red-50 text-red-500 hover:bg-red-100 transition-colors" title="Reject"><XCircle className="w-4 h-4" /></button>}
                    <button onClick={() => toggleFeatured(l.id, l.is_featured)} className={`p-2 rounded-xl transition-colors ${l.is_featured ? 'bg-gold/20 text-gold' : 'bg-light-gray text-warm-gray hover:text-gold'}`} title="Toggle Featured"><Star className="w-4 h-4" /></button>
                    <button onClick={() => adminDeleteListing(l.id)} className="p-2 rounded-xl bg-red-50 text-red-400 hover:bg-red-100 transition-colors" title="Delete"><Trash2 className="w-4 h-4" /></button>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          {/* User Management */}
          <TabsContent value="users">
            <div className="flex gap-3 mb-4 flex-wrap">
              <Input placeholder="Search by name..." value={userSearch} onChange={e => setUserSearch(e.target.value)} className="max-w-xs" />
              <div className="flex gap-2 flex-wrap">
                {[['all', 'All'], ['verified', 'Verified'], ['unverified', 'Unverified'], ['admins', 'Admins']].map(([f, label]) => (
                  <button key={f} onClick={() => setUserFilter(f)} className={`px-3 py-1.5 rounded-full text-sm transition-all ${userFilter === f ? 'bg-obsidian text-gold' : 'bg-white border border-light-gray text-warm-gray'}`}>{label}</button>
                ))}
              </div>
            </div>
            <p className="text-sm text-warm-gray mb-3">{filteredUsers.length} users</p>
            <div className="space-y-3">
              {filteredUsers.map(u => (
                <div key={u.id} className="bg-white rounded-2xl p-4 border border-light-gray flex items-center gap-4">
                  <div className="w-12 h-12 bg-gold/20 rounded-full flex items-center justify-center text-lg font-bold text-gold flex-shrink-0">{u.full_name?.[0] || '?'}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="font-bold text-obsidian text-sm">{u.full_name || 'Unnamed User'}</p>
                      {u.is_verified && <span className="text-xs text-blue-600 flex items-center gap-0.5"><BadgeCheck className="w-3 h-3" /> Verified</span>}
                      {u.is_admin && <span className="text-xs text-gold flex items-center gap-0.5"><Shield className="w-3 h-3" /> Admin</span>}
                    </div>
                    <p className="text-xs text-warm-gray">{u.phone} · {u.state} · Joined {new Date(u.created_at).toLocaleDateString('en-NG')}</p>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <button onClick={() => verifyUser(u.id, u.is_verified)} className={`text-xs px-3 py-1.5 rounded-xl font-medium transition-all ${u.is_verified ? 'bg-blue-100 text-blue-600 hover:bg-blue-200' : 'bg-light-gray text-warm-gray hover:bg-blue-50 hover:text-blue-600'}`}>
                      {u.is_verified ? 'Unverify' : 'Verify'}
                    </button>
                    <button onClick={() => makeAdmin(u.id, u.is_admin)} className={`text-xs px-3 py-1.5 rounded-xl font-medium transition-all ${u.is_admin ? 'bg-gold/20 text-gold hover:bg-gold/30' : 'bg-light-gray text-warm-gray hover:bg-gold/10 hover:text-gold'}`}>
                      {u.is_admin ? 'Remove Admin' : 'Make Admin'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          {/* Reviews Moderation */}
          <TabsContent value="reviews">
            <p className="text-sm text-warm-gray mb-4">{reviews.length} reviews on platform</p>
            <div className="space-y-3">
              {reviews.map(r => (
                <div key={r.id} className="bg-white rounded-2xl p-4 border border-light-gray flex items-start gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <span className="font-medium text-obsidian text-sm">{r.reviewer?.full_name}</span>
                      <span className="text-warm-gray text-xs">→ reviewed</span>
                      <span className="font-medium text-obsidian text-sm">{(r as any).seller?.full_name}</span>
                      <div className="flex gap-0.5">{[1,2,3,4,5].map(s => <Star key={s} className={`w-3 h-3 ${s <= r.rating ? 'text-gold fill-gold' : 'text-light-gray'}`} />)}</div>
                    </div>
                    {r.comment && <p className="text-sm text-warm-gray">{r.comment}</p>}
                    <p className="text-xs text-warm-gray mt-1">For: {(r as any).listing?.title} · {new Date(r.created_at).toLocaleDateString('en-NG')}</p>
                  </div>
                  <button onClick={() => deleteReview(r.id)} className="p-2 rounded-xl bg-red-50 text-red-400 hover:bg-red-100 flex-shrink-0"><Trash2 className="w-4 h-4" /></button>
                </div>
              ))}
            </div>
          </TabsContent>

          {/* Waitlist */}
          <TabsContent value="waitlist">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="font-bold text-obsidian text-lg">{waitlist.length} Email Leads</h3>
                <p className="text-warm-gray text-sm">People who signed up for early access</p>
              </div>
              <Button onClick={exportWaitlist} className="bg-obsidian text-gold hover:bg-obsidian/90 gap-2"><Download className="w-4 h-4" /> Export CSV</Button>
            </div>
            <div className="bg-white rounded-2xl border border-light-gray overflow-hidden">
              <table className="w-full">
                <thead className="bg-light-gray/50">
                  <tr>
                    <th className="text-left px-4 py-3 text-xs font-bold text-warm-gray uppercase">#</th>
                    <th className="text-left px-4 py-3 text-xs font-bold text-warm-gray uppercase">Email</th>
                    <th className="text-left px-4 py-3 text-xs font-bold text-warm-gray uppercase">Date Joined</th>
                  </tr>
                </thead>
                <tbody>
                  {waitlist.map((w, i) => (
                    <tr key={w.id} className="border-t border-light-gray hover:bg-light-gray/30 transition-colors">
                      <td className="px-4 py-3 text-sm text-warm-gray">{i + 1}</td>
                      <td className="px-4 py-3 text-sm font-medium text-obsidian">{w.email}</td>
                      <td className="px-4 py-3 text-sm text-warm-gray">{new Date(w.created_at).toLocaleDateString('en-NG', { day: 'numeric', month: 'short', year: 'numeric' })}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {waitlist.length === 0 && <div className="text-center py-12 text-warm-gray"><TrendingUp className="w-12 h-12 mx-auto mb-3 text-light-gray" /><p>No waitlist signups yet</p></div>}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
