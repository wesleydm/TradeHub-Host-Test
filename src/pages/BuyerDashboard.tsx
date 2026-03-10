import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Heart, MessageCircle, Star, User, Settings, LogOut, Send, Trash2, MapPin, Eye, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAuth } from '@/contexts/AuthContext';
import { supabase, formatNaira } from '@/lib/supabase';       // values
import type { Listing, Review, SavedListing, Message} from '@/lib/supabase';         // types
import { nigerianStates } from '@/lib/states';
import { toast } from 'sonner';

type Conversation = {
  otherUserId: string;
  otherUserName: string;
  listingId: string;
  listingTitle: string;
  lastMessage: string;
  lastTime: string;
  unread: number;
  messages: Message[];
};

export default function BuyerDashboard() {
  const { user, profile, updateProfile, signOut } = useAuth();
  const [saved, setSaved] = useState<SavedListing[]>([]);
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeConv, setActiveConv] = useState<Conversation | null>(null);
  const [msgInput, setMsgInput] = useState('');
  const [sendingMsg, setSendingMsg] = useState(false);
  const [reviews, setReviews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [profileForm, setProfileForm] = useState({ full_name: '', phone: '', state: '' });
  const [savingProfile, setSavingProfile] = useState(false);

  useEffect(() => {
    if (user) { fetchAll(); }
  }, [user]);

  useEffect(() => {
    if (profile) setProfileForm({ full_name: profile.full_name || '', phone: profile.phone || '', state: profile.state || '' });
  }, [profile]);

  const fetchAll = async () => {
    setLoading(true);
    const [savedRes, msgRes, revRes] = await Promise.all([
      supabase.from('saved_listings').select('*, listing:listings(*, seller:profiles(full_name, is_verified), category:categories(name))').eq('user_id', user!.id).order('created_at', { ascending: false }),
      supabase.from('messages').select('*, sender:profiles!messages_sender_id_fkey(full_name), receiver:profiles!messages_receiver_id_fkey(full_name), listing:listings(title)').or(`sender_id.eq.${user!.id},receiver_id.eq.${user!.id}`).order('created_at', { ascending: true }),
      supabase.from('reviews').select('*, listing:listings(title)').eq('reviewer_id', user!.id).order('created_at', { ascending: false }),
    ]);
    setSaved((savedRes.data as SavedListing[]) || []);
    setReviews(revRes.data || []);
    // Group messages into conversations
    const msgs = (msgRes.data as Message[]) || [];
    const convMap: Record<string, Conversation> = {};
    msgs.forEach(m => {
      const isMe = m.sender_id === user!.id;
      const otherId = isMe ? m.receiver_id : m.sender_id;
      const otherName = isMe ? (m.receiver as any)?.full_name : (m.sender as any)?.full_name;
      const key = `${otherId}-${m.listing_id}`;
      if (!convMap[key]) convMap[key] = { otherUserId: otherId, otherUserName: otherName || 'User', listingId: m.listing_id, listingTitle: (m.listing as any)?.title || 'Listing', lastMessage: '', lastTime: '', unread: 0, messages: [] };
      convMap[key].messages.push(m);
      convMap[key].lastMessage = m.content;
      convMap[key].lastTime = m.created_at;
      if (!isMe && !m.is_read) convMap[key].unread++;
    });
    setConversations(Object.values(convMap));
    setLoading(false);
  };

  const removeSaved = async (savedId: string) => {
    await supabase.from('saved_listings').delete().eq('id', savedId);
    setSaved(prev => prev.filter(s => s.id !== savedId));
    toast.success('Removed from saved');
  };

  const openConversation = async (conv: Conversation) => {
    setActiveConv(conv);
    // Mark messages as read
    await supabase.from('messages').update({ is_read: true }).eq('receiver_id', user!.id).eq('sender_id', conv.otherUserId).eq('listing_id', conv.listingId);
    setConversations(prev => prev.map(c => c === conv ? { ...c, unread: 0 } : c));
  };

  const sendMessage = async () => {
    if (!activeConv || !msgInput.trim()) return;
    setSendingMsg(true);
    const { data } = await supabase.from('messages').insert({
      listing_id: activeConv.listingId, sender_id: user!.id, receiver_id: activeConv.otherUserId, content: msgInput,
    }).select('*, sender:profiles!messages_sender_id_fkey(full_name), receiver:profiles!messages_receiver_id_fkey(full_name), listing:listings(title)').single();
    if (data) {
      const updConv = { ...activeConv, messages: [...activeConv.messages, data as Message], lastMessage: msgInput };
      setActiveConv(updConv);
      setConversations(prev => prev.map(c => c.listingId === activeConv.listingId && c.otherUserId === activeConv.otherUserId ? updConv : c));
    }
    setMsgInput(''); setSendingMsg(false);
  };

  const saveProfile = async () => {
    setSavingProfile(true);
    const { error } = await updateProfile(profileForm as any);
    setSavingProfile(false);
    if (error) toast.error(error);
    else toast.success('Profile updated!');
  };

  if (!user) return <div className="min-h-screen bg-cream pt-32 flex items-center justify-center"><p className="text-warm-gray">Please sign in to view your dashboard.</p></div>;

  const initials = profile?.full_name?.split(' ').map((n: string) => n[0]).join('').toUpperCase().slice(0, 2) || '?';

  return (
    <div className="min-h-screen bg-cream pt-20">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <div className="w-16 h-16 bg-gold rounded-2xl flex items-center justify-center text-2xl font-bold text-obsidian">{initials}</div>
          <div>
            <h1 className="text-2xl font-bold text-obsidian">Welcome back, {profile?.full_name?.split(' ')[0] || 'there'}!</h1>
            <p className="text-warm-gray">{user.email}</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Saved Items', value: saved.length, icon: Heart, color: 'text-red-500' },
            { label: 'Conversations', value: conversations.length, icon: MessageCircle, color: 'text-blue-500' },
            { label: 'Reviews Given', value: reviews.length, icon: Star, color: 'text-gold' },
            { label: 'Total Unread', value: conversations.reduce((s, c) => s + c.unread, 0), icon: MessageCircle, color: 'text-green-500' },
          ].map(({ label, value, icon: Icon, color }) => (
            <div key={label} className="bg-white rounded-2xl p-4 border border-light-gray">
              <Icon className={`w-6 h-6 ${color} mb-2`} />
              <p className="text-2xl font-bold text-obsidian">{value}</p>
              <p className="text-xs text-warm-gray">{label}</p>
            </div>
          ))}
        </div>

        <Tabs defaultValue="saved">
          <TabsList className="bg-white border border-light-gray rounded-2xl p-1 mb-6 flex-wrap gap-1 h-auto">
            <TabsTrigger value="saved" className="rounded-xl data-[state=active]:bg-obsidian data-[state=active]:text-gold gap-2"><Heart className="w-4 h-4" /> Saved</TabsTrigger>
            <TabsTrigger value="messages" className="rounded-xl data-[state=active]:bg-obsidian data-[state=active]:text-gold gap-2"><MessageCircle className="w-4 h-4" /> Messages</TabsTrigger>
            <TabsTrigger value="reviews" className="rounded-xl data-[state=active]:bg-obsidian data-[state=active]:text-gold gap-2"><Star className="w-4 h-4" /> Reviews</TabsTrigger>
            <TabsTrigger value="profile" className="rounded-xl data-[state=active]:bg-obsidian data-[state=active]:text-gold gap-2"><Settings className="w-4 h-4" /> Profile</TabsTrigger>
          </TabsList>

          {/* Saved Items */}
          <TabsContent value="saved">
            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">{[...Array(3)].map((_, i) => <div key={i} className="bg-white rounded-2xl h-48 animate-pulse" />)}</div>
            ) : saved.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-3xl border border-light-gray">
                <Heart className="w-16 h-16 text-light-gray mx-auto mb-4" />
                <h3 className="font-bold text-obsidian text-lg mb-2">No saved items yet</h3>
                <p className="text-warm-gray mb-4">Browse listings and tap the heart to save them here</p>
                <Link to="/browse"><Button className="bg-gold text-obsidian">Browse Listings</Button></Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {saved.map(sv => {
                  const l = sv.listing as Listing;
                  if (!l) return null;
                  return (
                    <div key={sv.id} className="bg-white rounded-2xl overflow-hidden border border-light-gray hover:border-gold/30 transition-all group">
                      <div className="relative aspect-video overflow-hidden">
                        <img src={l.images?.[0] || '/images/listing-phone.jpg'} alt={l.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                      </div>
                      <div className="p-4">
                        <p className="font-bold text-obsidian">{formatNaira(l.price)}</p>
                        <Link to={`/listing/${l.id}`}><p className="text-sm text-warm-gray hover:text-obsidian line-clamp-1 mt-1">{l.title}</p></Link>
                        <div className="flex items-center justify-between mt-3">
                          <span className="text-xs text-warm-gray flex items-center gap-1"><MapPin className="w-3 h-3" />{l.state}</span>
                          <button onClick={() => removeSaved(sv.id)} className="text-xs text-red-400 hover:text-red-600 flex items-center gap-1"><Trash2 className="w-3 h-3" /> Remove</button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </TabsContent>

          {/* Messages */}
          <TabsContent value="messages">
            <div className="bg-white rounded-3xl border border-light-gray overflow-hidden" style={{ minHeight: '500px' }}>
              {conversations.length === 0 ? (
                <div className="flex items-center justify-center h-64">
                  <div className="text-center">
                    <MessageCircle className="w-16 h-16 text-light-gray mx-auto mb-4" />
                    <p className="font-bold text-obsidian mb-2">No messages yet</p>
                    <p className="text-warm-gray text-sm">Message a seller on any listing to start a conversation</p>
                  </div>
                </div>
              ) : (
                <div className="flex h-full" style={{ minHeight: '500px' }}>
                  {/* Conversation List */}
                  <div className="w-72 border-r border-light-gray flex-shrink-0">
                    <div className="p-4 border-b border-light-gray"><h3 className="font-bold text-obsidian">Messages</h3></div>
                    <div className="overflow-y-auto">
                      {conversations.map(conv => (
                        <button key={`${conv.otherUserId}-${conv.listingId}`} onClick={() => openConversation(conv)} className={`w-full text-left px-4 py-3 border-b border-light-gray hover:bg-light-gray/50 transition-colors ${activeConv?.listingId === conv.listingId && activeConv?.otherUserId === conv.otherUserId ? 'bg-gold/10 border-l-2 border-l-gold' : ''}`}>
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-medium text-obsidian text-sm truncate">{conv.otherUserName}</span>
                            {conv.unread > 0 && <span className="w-5 h-5 bg-gold text-obsidian text-xs rounded-full flex items-center justify-center font-bold">{conv.unread}</span>}
                          </div>
                          <p className="text-xs text-warm-gray truncate">{conv.listingTitle}</p>
                          <p className="text-xs text-warm-gray truncate mt-1">{conv.lastMessage}</p>
                        </button>
                      ))}
                    </div>
                  </div>
                  {/* Chat Area */}
                  <div className="flex-1 flex flex-col">
                    {activeConv ? (
                      <>
                        <div className="p-4 border-b border-light-gray flex items-center gap-3">
                          <div className="w-9 h-9 bg-gold/20 rounded-full flex items-center justify-center text-sm font-bold text-gold">{activeConv.otherUserName[0]}</div>
                          <div><p className="font-bold text-obsidian text-sm">{activeConv.otherUserName}</p><p className="text-xs text-warm-gray">{activeConv.listingTitle}</p></div>
                          <Link to={`/listing/${activeConv.listingId}`} className="ml-auto text-xs text-gold hover:underline">View Listing →</Link>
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
                          <Input value={msgInput} onChange={e => setMsgInput(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') sendMessage(); }} placeholder="Type a message..." className="flex-1" />
                          <Button onClick={sendMessage} disabled={sendingMsg || !msgInput.trim()} className="bg-obsidian text-gold hover:bg-obsidian/90"><Send className="w-4 h-4" /></Button>
                        </div>
                      </>
                    ) : (
                      <div className="flex-1 flex items-center justify-center text-warm-gray">Select a conversation</div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </TabsContent>

          {/* Reviews */}
          <TabsContent value="reviews">
            {reviews.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-3xl border border-light-gray">
                <Star className="w-16 h-16 text-light-gray mx-auto mb-4" />
                <p className="font-bold text-obsidian mb-2">No reviews given yet</p>
                <p className="text-warm-gray text-sm">Leave reviews for sellers after buying from them</p>
              </div>
            ) : (
              <div className="space-y-4">
                {reviews.map(r => (
                  <div key={r.id} className="bg-white rounded-2xl p-5 border border-light-gray">
                    <div className="flex items-center gap-2 mb-2">
                      {[1,2,3,4,5].map(s => <Star key={s} className={`w-4 h-4 ${s <= r.rating ? 'text-gold fill-gold' : 'text-light-gray'}`} />)}
                      <span className="text-xs text-warm-gray ml-2">{new Date(r.created_at).toLocaleDateString('en-NG')}</span>
                    </div>
                    <p className="text-sm text-obsidian">{r.comment}</p>
                    <p className="text-xs text-warm-gray mt-2">For: {r.listing?.title}</p>
                  </div>
                ))}
              </div>
            )}
          </TabsContent>

          {/* Profile Settings */}
          <TabsContent value="profile">
            <div className="bg-white rounded-3xl p-6 border border-light-gray max-w-lg space-y-5">
              <h3 className="font-bold text-obsidian text-xl">Profile Settings</h3>
              <div>
                <Label>Full Name</Label>
                <Input value={profileForm.full_name} onChange={e => setProfileForm(p => ({ ...p, full_name: e.target.value }))} className="mt-1 h-11" />
              </div>
              <div>
                <Label>Phone Number</Label>
                <Input value={profileForm.phone} onChange={e => setProfileForm(p => ({ ...p, phone: e.target.value }))} className="mt-1 h-11" />
              </div>
              <div>
                <Label>State</Label>
                <select value={profileForm.state} onChange={e => setProfileForm(p => ({ ...p, state: e.target.value }))} className="mt-1 w-full h-11 px-3 rounded-xl border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-gold/50">
                  {nigerianStates.filter(s => s !== 'All Nigeria').map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div className="pt-2 border-t border-light-gray">
                <Label className="text-warm-gray">Email Address</Label>
                <Input value={user.email || ''} disabled className="mt-1 h-11 bg-light-gray/50" />
                <p className="text-xs text-warm-gray mt-1">Email cannot be changed</p>
              </div>
              <Button onClick={saveProfile} disabled={savingProfile} className="w-full bg-gold text-obsidian hover:bg-gold/90 font-bold h-11">
                {savingProfile ? 'Saving...' : 'Save Changes'}
              </Button>
              <div className="pt-4 border-t border-light-gray">
                <Button onClick={signOut} variant="outline" className="w-full gap-2 text-red-500 border-red-200 hover:bg-red-50">
                  <LogOut className="w-4 h-4" /> Sign Out
                </Button>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
