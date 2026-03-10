import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Eye, Heart, MessageCircle, Star, TrendingUp, Package, Pause, CheckCircle, Trash2, Edit, Send, Zap, BadgeCheck, AlertCircle, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAuth } from '@/contexts/AuthContext';
import { supabase, formatNaira } from '@/lib/supabase';       // values
import type { Listing, Review, Message, CATEGORIES } from '@/lib/supabase';         // types
import { toast } from 'sonner';

const STATUS_COLORS: Record<string, string> = {
  active: 'bg-green-100 text-green-700',
  sold: 'bg-gray-100 text-gray-600',
  paused: 'bg-yellow-100 text-yellow-700',
  pending: 'bg-orange-100 text-orange-700',
  rejected: 'bg-red-100 text-red-700',
};

type Conversation = {
  otherUserId: string;
  otherUserName: string;
  listingId: string;
  listingTitle: string;
  lastMessage: string;
  unread: number;
  messages: Message[];
};

const BOOST_PACKAGES = [
  { name: 'Basic Boost', price: 500, days: 7, desc: 'Top of search results for 7 days' },
  { name: 'Standard Boost', price: 1500, days: 14, desc: 'Featured badge + top results for 14 days' },
  { name: 'Premium Boost', price: 3000, days: 30, desc: 'Max exposure + homepage placement for 30 days' },
  { name: 'Featured Listing', price: 5000, days: 7, desc: 'Homepage hero section placement for 7 days' },
];

export default function SellerDashboard() {
  const { user, profile, updateProfile } = useAuth();
  const [listings, setListings] = useState<Listing[]>([]);
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeConv, setActiveConv] = useState<Conversation | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [msgInput, setMsgInput] = useState('');
  const [sendingMsg, setSendingMsg] = useState(false);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [boostModal, setBoostModal] = useState<{ listing: Listing; pkg: typeof BOOST_PACKAGES[0] } | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  useEffect(() => { if (user) fetchAll(); }, [user]);

  const fetchAll = async () => {
    setLoading(true);
    const [listRes, msgRes, revRes] = await Promise.all([
      supabase.from('listings').select('*, category:categories(name)').eq('seller_id', user!.id).order('created_at', { ascending: false }),
      supabase.from('messages').select('*, sender:profiles!messages_sender_id_fkey(full_name), receiver:profiles!messages_receiver_id_fkey(full_name), listing:listings(title)').or(`sender_id.eq.${user!.id},receiver_id.eq.${user!.id}`).order('created_at', { ascending: true }),
      supabase.from('reviews').select('*, reviewer:profiles(full_name)').eq('seller_id', user!.id).order('created_at', { ascending: false }),
    ]);
    setListings((listRes.data as Listing[]) || []);
    setReviews((revRes.data as Review[]) || []);

    const msgs = (msgRes.data as Message[]) || [];
    const convMap: Record<string, Conversation> = {};
    msgs.forEach(m => {
      const isMe = m.sender_id === user!.id;
      const otherId = isMe ? m.receiver_id : m.sender_id;
      const otherName = isMe ? (m.receiver as any)?.full_name : (m.sender as any)?.full_name;
      const key = `${otherId}-${m.listing_id}`;
      if (!convMap[key]) convMap[key] = { otherUserId: otherId, otherUserName: otherName || 'User', listingId: m.listing_id, listingTitle: (m.listing as any)?.title || 'Listing', lastMessage: '', unread: 0, messages: [] };
      convMap[key].messages.push(m);
      convMap[key].lastMessage = m.content;
      if (!isMe && !m.is_read) convMap[key].unread++;
    });
    setConversations(Object.values(convMap));
    setLoading(false);
  };

  const toggleStatus = async (id: string, currentStatus: string) => {
    const newStatus = currentStatus === 'active' ? 'paused' : 'active';
    await supabase.from('listings').update({ status: newStatus }).eq('id', id);
    setListings(prev => prev.map(l => l.id === id ? { ...l, status: newStatus as any } : l));
    toast.success(`Listing ${newStatus === 'active' ? 'activated' : 'paused'}`);
  };

  const markSold = async (id: string) => {
    await supabase.from('listings').update({ status: 'sold' }).eq('id', id);
    setListings(prev => prev.map(l => l.id === id ? { ...l, status: 'sold' } : l));
    toast.success('Listing marked as sold');
  };

  const deleteListing = async (id: string) => {
    await supabase.from('listings').delete().eq('id', id);
    setListings(prev => prev.filter(l => l.id !== id));
    setDeleteConfirm(null);
    toast.success('Listing deleted');
  };

  const openConversation = async (conv: Conversation) => {
    setActiveConv(conv);
    await supabase.from('messages').update({ is_read: true }).eq('receiver_id', user!.id).eq('sender_id', conv.otherUserId).eq('listing_id', conv.listingId);
    setConversations(prev => prev.map(c => c === conv ? { ...c, unread: 0 } : c));
  };

  const sendMessage = async () => {
    if (!activeConv || !msgInput.trim()) return;
    setSendingMsg(true);
    const { data } = await supabase.from('messages').insert({ listing_id: activeConv.listingId, sender_id: user!.id, receiver_id: activeConv.otherUserId, content: msgInput }).select('*, sender:profiles!messages_sender_id_fkey(full_name), receiver:profiles!messages_receiver_id_fkey(full_name), listing:listings(title)').single();
    if (data) {
      const updConv = { ...activeConv, messages: [...activeConv.messages, data as Message], lastMessage: msgInput };
      setActiveConv(updConv);
      setConversations(prev => prev.map(c => c.listingId === activeConv.listingId && c.otherUserId === activeConv.otherUserId ? updConv : c));
    }
    setMsgInput(''); setSendingMsg(false);
  };

  const filteredListings = statusFilter === 'all' ? listings : listings.filter(l => l.status === statusFilter);
  const totalViews = listings.reduce((s, l) => s + (l.views || 0), 0);
  const totalSaves = listings.reduce((s, l) => s + (l.saves || 0), 0);
  const activeCount = listings.filter(l => l.status === 'active').length;
  const avgRating = reviews.length ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length : 0;
  const unreadCount = conversations.reduce((s, c) => s + c.unread, 0);

  if (!user) return <div className="min-h-screen bg-cream pt-32 flex items-center justify-center"><p>Please sign in.</p></div>;

  return (
    <div className="min-h-screen bg-cream pt-20">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-obsidian">Seller Dashboard</h1>
            <p className="text-warm-gray">Manage your listings and grow your sales</p>
          </div>
          <Link to="/post-ad"><Button className="bg-gold text-obsidian hover:bg-gold/90 font-bold gap-2"><Plus className="w-4 h-4" /> New Listing</Button></Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          {[
            { label: 'Total Listings', value: listings.length, icon: Package, color: 'text-obsidian' },
            { label: 'Active', value: activeCount, icon: CheckCircle, color: 'text-green-500' },
            { label: 'Total Views', value: totalViews.toLocaleString(), icon: Eye, color: 'text-blue-500' },
            { label: 'Saves', value: totalSaves, icon: Heart, color: 'text-red-500' },
            { label: 'Rating', value: avgRating.toFixed(1) + '★', icon: Star, color: 'text-gold' },
          ].map(({ label, value, icon: Icon, color }) => (
            <div key={label} className="bg-white rounded-2xl p-4 border border-light-gray text-center">
              <Icon className={`w-6 h-6 ${color} mx-auto mb-2`} />
              <p className="text-xl font-bold text-obsidian">{value}</p>
              <p className="text-xs text-warm-gray">{label}</p>
            </div>
          ))}
        </div>

        <Tabs defaultValue="listings">
          <TabsList className="bg-white border border-light-gray rounded-2xl p-1 mb-6 flex-wrap gap-1 h-auto">
            <TabsTrigger value="listings" className="rounded-xl data-[state=active]:bg-obsidian data-[state=active]:text-gold gap-1.5"><Package className="w-4 h-4" /> My Listings</TabsTrigger>
            <TabsTrigger value="messages" className="rounded-xl data-[state=active]:bg-obsidian data-[state=active]:text-gold gap-1.5 relative">
              <MessageCircle className="w-4 h-4" /> Messages
              {unreadCount > 0 && <span className="absolute -top-1 -right-1 w-4 h-4 bg-gold text-obsidian text-xs rounded-full flex items-center justify-center font-bold">{unreadCount}</span>}
            </TabsTrigger>
            <TabsTrigger value="reviews" className="rounded-xl data-[state=active]:bg-obsidian data-[state=active]:text-gold gap-1.5"><Star className="w-4 h-4" /> Reviews</TabsTrigger>
            <TabsTrigger value="boost" className="rounded-xl data-[state=active]:bg-obsidian data-[state=active]:text-gold gap-1.5"><Zap className="w-4 h-4" /> Boost</TabsTrigger>
          </TabsList>

          {/* My Listings */}
          <TabsContent value="listings">
            <div className="flex gap-2 mb-4 flex-wrap">
              {['all', 'active', 'paused', 'sold', 'pending', 'rejected'].map(s => (
                <button key={s} onClick={() => setStatusFilter(s)} className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all capitalize ${statusFilter === s ? 'bg-obsidian text-gold' : 'bg-white border border-light-gray text-warm-gray hover:border-obsidian'}`}>{s}</button>
              ))}
            </div>
            {loading ? <div className="animate-pulse space-y-3">{[...Array(3)].map((_, i) => <div key={i} className="bg-white rounded-2xl h-20" />)}</div> : filteredListings.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-3xl border border-light-gray">
                <Package className="w-16 h-16 text-light-gray mx-auto mb-4" />
                <p className="font-bold text-obsidian mb-2">No listings found</p>
                <Link to="/post-ad"><Button className="bg-gold text-obsidian mt-2">Post Your First Ad</Button></Link>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredListings.map(l => (
                  <div key={l.id} className="bg-white rounded-2xl p-4 border border-light-gray flex items-center gap-4">
                    <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0">
                      <img src={l.images?.[0] || '/images/listing-phone.jpg'} alt={l.title} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="font-bold text-obsidian text-sm truncate">{l.title}</p>
                        <span className={`text-xs px-2 py-0.5 rounded-full capitalize font-medium ${STATUS_COLORS[l.status]}`}>{l.status}</span>
                      </div>
                      <p className="text-gold font-bold">{formatNaira(l.price)}</p>
                      <div className="flex items-center gap-4 text-xs text-warm-gray mt-1">
                        <span className="flex items-center gap-1"><Eye className="w-3 h-3" />{l.views}</span>
                        <span className="flex items-center gap-1"><Heart className="w-3 h-3" />{l.saves}</span>
                        <span>{(l.category as any)?.name}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0 flex-wrap justify-end">
                      {l.status !== 'sold' && (
                        <>
                          <button onClick={() => toggleStatus(l.id, l.status)} className="p-2 rounded-xl hover:bg-light-gray transition-colors text-warm-gray" title={l.status === 'active' ? 'Pause' : 'Activate'}>
                            <Pause className="w-4 h-4" />
                          </button>
                          <button onClick={() => markSold(l.id)} className="p-2 rounded-xl hover:bg-green-50 transition-colors text-green-600" title="Mark as Sold">
                            <CheckCircle className="w-4 h-4" />
                          </button>
                        </>
                      )}
                      <button onClick={() => setDeleteConfirm(l.id)} className="p-2 rounded-xl hover:bg-red-50 transition-colors text-red-400" title="Delete">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </TabsContent>

          {/* Messages */}
          <TabsContent value="messages">
            <div className="bg-white rounded-3xl border border-light-gray overflow-hidden" style={{ minHeight: '500px' }}>
              {conversations.length === 0 ? (
                <div className="flex items-center justify-center h-64 text-center">
                  <div><MessageCircle className="w-16 h-16 text-light-gray mx-auto mb-4" /><p className="font-bold text-obsidian">No messages yet</p><p className="text-warm-gray text-sm">Buyers will contact you here</p></div>
                </div>
              ) : (
                <div className="flex h-full" style={{ minHeight: '500px' }}>
                  <div className="w-72 border-r border-light-gray flex-shrink-0">
                    <div className="p-4 border-b border-light-gray"><h3 className="font-bold text-obsidian">Buyer Messages</h3></div>
                    {conversations.map(conv => (
                      <button key={`${conv.otherUserId}-${conv.listingId}`} onClick={() => openConversation(conv)} className={`w-full text-left px-4 py-3 border-b border-light-gray hover:bg-light-gray/50 transition-colors ${activeConv?.listingId === conv.listingId && activeConv?.otherUserId === conv.otherUserId ? 'bg-gold/10 border-l-2 border-l-gold' : ''}`}>
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-medium text-obsidian text-sm">{conv.otherUserName}</span>
                          {conv.unread > 0 && <span className="w-5 h-5 bg-gold text-obsidian text-xs rounded-full flex items-center justify-center font-bold">{conv.unread}</span>}
                        </div>
                        <p className="text-xs text-warm-gray truncate">{conv.listingTitle}</p>
                        <p className="text-xs text-warm-gray truncate">{conv.lastMessage}</p>
                      </button>
                    ))}
                  </div>
                  <div className="flex-1 flex flex-col">
                    {activeConv ? (
                      <>
                        <div className="p-4 border-b border-light-gray flex items-center gap-3">
                          <div className="w-9 h-9 bg-gold/20 rounded-full flex items-center justify-center text-sm font-bold text-gold">{activeConv.otherUserName[0]}</div>
                          <div><p className="font-bold text-obsidian text-sm">{activeConv.otherUserName}</p><p className="text-xs text-warm-gray">{activeConv.listingTitle}</p></div>
                        </div>
                        <div className="flex-1 p-4 overflow-y-auto space-y-3" style={{ maxHeight: '350px' }}>
                          {activeConv.messages.map(m => {
                            const isMe = m.sender_id === user!.id;
                            return (
                              <div key={m.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                                <div className={`max-w-xs px-4 py-2.5 rounded-2xl text-sm ${isMe ? 'bg-obsidian text-cream' : 'bg-light-gray text-obsidian'}`}>
                                  <p>{m.content}</p>
                                  <p className={`text-xs mt-1 ${isMe ? 'text-cream/60' : 'text-warm-gray'}`}>{new Date(m.created_at).toLocaleTimeString('en-NG', { hour: '2-digit', minute: '2-digit' })}</p>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                        <div className="p-4 border-t border-light-gray flex gap-2">
                          <Input value={msgInput} onChange={e => setMsgInput(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') sendMessage(); }} placeholder="Reply to buyer..." className="flex-1" />
                          <Button onClick={sendMessage} disabled={sendingMsg || !msgInput.trim()} className="bg-obsidian text-gold"><Send className="w-4 h-4" /></Button>
                        </div>
                      </>
                    ) : <div className="flex-1 flex items-center justify-center text-warm-gray">Select a conversation</div>}
                  </div>
                </div>
              )}
            </div>
          </TabsContent>

          {/* Reviews */}
          <TabsContent value="reviews">
            {reviews.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-3xl border border-light-gray"><Star className="w-16 h-16 text-light-gray mx-auto mb-4" /><p className="font-bold text-obsidian">No reviews yet</p><p className="text-warm-gray text-sm">Reviews will appear after buyers rate you</p></div>
            ) : (
              <>
                <div className="bg-white rounded-2xl p-5 border border-light-gray mb-5 flex items-center gap-6">
                  <div className="text-center"><p className="text-5xl font-bold text-obsidian">{avgRating.toFixed(1)}</p><div className="flex gap-1 justify-center mt-2">{[1,2,3,4,5].map(s => <Star key={s} className={`w-5 h-5 ${s <= Math.round(avgRating) ? 'text-gold fill-gold' : 'text-light-gray'}`} />)}</div><p className="text-xs text-warm-gray mt-1">{reviews.length} reviews</p></div>
                  <div className="flex-1 space-y-2">
                    {[5,4,3,2,1].map(stars => {
                      const count = reviews.filter(r => r.rating === stars).length;
                      return <div key={stars} className="flex items-center gap-3"><span className="text-xs w-8">{stars}★</span><div className="flex-1 bg-light-gray rounded-full h-2"><div className="bg-gold rounded-full h-2" style={{ width: `${reviews.length ? (count / reviews.length) * 100 : 0}%` }} /></div><span className="text-xs text-warm-gray w-6">{count}</span></div>;
                    })}
                  </div>
                </div>
                <div className="space-y-4">
                  {reviews.map(r => (
                    <div key={r.id} className="bg-white rounded-2xl p-5 border border-light-gray">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-9 h-9 bg-gold/20 rounded-full flex items-center justify-center text-sm font-bold text-gold">{r.reviewer?.full_name?.[0]}</div>
                        <div>
                          <p className="font-medium text-obsidian text-sm">{r.reviewer?.full_name}</p>
                          <div className="flex gap-0.5">{[1,2,3,4,5].map(s => <Star key={s} className={`w-3 h-3 ${s <= r.rating ? 'text-gold fill-gold' : 'text-light-gray'}`} />)}</div>
                        </div>
                        <span className="text-xs text-warm-gray ml-auto">{new Date(r.created_at).toLocaleDateString('en-NG')}</span>
                      </div>
                      {r.comment && <p className="text-sm text-warm-gray">{r.comment}</p>}
                    </div>
                  ))}
                </div>
              </>
            )}
          </TabsContent>

          {/* Boost */}
          <TabsContent value="boost">
            <div className="mb-6">
              <h3 className="font-bold text-obsidian text-lg mb-2">Boost Your Listings</h3>
              <p className="text-warm-gray text-sm">Boosted listings get up to 10× more views. Payment via OPay instant transfer.</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {BOOST_PACKAGES.map(pkg => (
                <div key={pkg.name} className="bg-white rounded-2xl p-5 border border-light-gray hover:border-gold transition-all">
                  <p className="font-bold text-obsidian">{pkg.name}</p>
                  <p className="text-2xl font-bold text-gold mt-1">{formatNaira(pkg.price)}</p>
                  <p className="text-xs text-warm-gray mt-1">{pkg.desc}</p>
                  <div className="mt-4 space-y-2">
                    {listings.filter(l => l.status === 'active').slice(0, 3).map(l => (
                      <button key={l.id} onClick={() => setBoostModal({ listing: l, pkg })} className="w-full text-left text-xs bg-light-gray rounded-xl p-2 hover:bg-gold/10 transition-colors truncate">
                        Boost: {l.title}
                      </button>
                    ))}
                    {listings.filter(l => l.status === 'active').length === 0 && <p className="text-xs text-warm-gray">Post a listing first to boost it</p>}
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Delete Confirm Modal */}
      {deleteConfirm && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-sm w-full shadow-2xl">
            <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
            <h3 className="font-bold text-obsidian text-lg text-center mb-2">Delete Listing?</h3>
            <p className="text-warm-gray text-sm text-center mb-6">This action cannot be undone. The listing and all its data will be permanently deleted.</p>
            <div className="flex gap-3">
              <Button variant="outline" className="flex-1" onClick={() => setDeleteConfirm(null)}>Cancel</Button>
              <Button className="flex-1 bg-red-500 text-white hover:bg-red-600" onClick={() => deleteListing(deleteConfirm)}>Delete</Button>
            </div>
          </div>
        </div>
      )}

      {/* Boost Payment Modal */}
      {boostModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-sm w-full shadow-2xl">
            <button onClick={() => setBoostModal(null)} className="absolute top-4 right-4 text-warm-gray hover:text-obsidian"><X className="w-5 h-5" /></button>
            <Zap className="w-12 h-12 text-gold mx-auto mb-3" />
            <h3 className="font-bold text-obsidian text-lg text-center mb-1">{boostModal.pkg.name}</h3>
            <p className="text-3xl font-bold text-gold text-center mb-4">{formatNaira(boostModal.pkg.price)}</p>
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 mb-5">
              <p className="font-semibold text-amber-800 text-sm mb-3">How to pay via OPay:</p>
              <ol className="text-sm text-amber-700 space-y-2 list-decimal list-inside">
                <li>Transfer <strong>{formatNaira(boostModal.pkg.price)}</strong> to OPay</li>
                <li>Account: <strong>9018214632</strong> (TradeHub Nigeria)</li>
                <li>Send your Listing ID on WhatsApp to <strong>09018214632</strong></li>
                <li>Your listing ID: <strong className="text-xs">{boostModal.listing.id.slice(0, 8)}...</strong></li>
                <li>Your listing will be boosted within <strong>1 hour</strong></li>
              </ol>
            </div>
            <a href="https://wa.me/2349018214632?text=I%20have%20paid%20for%20boost%20package" target="_blank" rel="noopener noreferrer">
              <Button className="w-full bg-green-500 text-white hover:bg-green-600 gap-2 mb-2">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" className="w-4 h-4" fill="white"><path d="M16.002 2C8.28 2 2 8.28 2 16c0 2.45.644 4.74 1.76 6.73L2 30l7.47-1.73A13.94 13.94 0 0016 30c7.72 0 14-6.28 14-14S23.72 2 16.002 2z"/></svg>
                Confirm Payment via WhatsApp
              </Button>
            </a>
            <Button variant="outline" className="w-full" onClick={() => setBoostModal(null)}>Cancel</Button>
          </div>
        </div>
      )}
    </div>
  );
}
