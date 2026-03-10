import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MapPin, Star, BadgeCheck, Package, MessageCircle, Phone, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { supabase, formatNaira } from '@/lib/supabase';       // values
import type { Listing, Review } from '@/lib/supabase';         // types
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';

export default function SellerProfile() {
  const { id } = useParams<{ id: string }>();
  const { user, openAuthModal } = useAuth();
  const [seller, setSeller] = useState<Profile | null>(null);
  const [listings, setListings] = useState<Listing[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'listings' | 'reviews'>('listings');
  const [msgOpen, setMsgOpen] = useState(false);
  const [msgContent, setMsgContent] = useState('');

  useEffect(() => { if (id) fetchAll(); }, [id]);

  const fetchAll = async () => {
    setLoading(true);
    const [sellerRes, listRes, revRes] = await Promise.all([
      supabase.from('profiles').select('*').eq('id', id!).single(),
      supabase.from('listings').select('*, category:categories(name)').eq('seller_id', id!).eq('status', 'active').order('created_at', { ascending: false }),
      supabase.from('reviews').select('*, reviewer:profiles(full_name)').eq('seller_id', id!).order('created_at', { ascending: false }),
    ]);
    setSeller(sellerRes.data as Profile);
    setListings((listRes.data as Listing[]) || []);
    setReviews((revRes.data as Review[]) || []);
    setLoading(false);
  };

  const sendMessage = async () => {
    if (!user) { openAuthModal('signin'); return; }
    if (!msgContent.trim()) return;
    const { error } = await supabase.from('messages').insert({ listing_id: listings[0]?.id || id!, sender_id: user.id, receiver_id: id!, content: msgContent });
    if (!error) { toast.success('Message sent!'); setMsgContent(''); setMsgOpen(false); }
  };

  if (loading) return <div className="min-h-screen bg-cream pt-32 flex items-center justify-center"><div className="animate-spin w-8 h-8 border-4 border-gold border-t-transparent rounded-full" /></div>;
  if (!seller) return <div className="min-h-screen bg-cream pt-32 flex items-center justify-center"><p className="text-warm-gray">Seller not found</p></div>;

  const avgRating = reviews.length ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length : 0;
  const initials = seller.full_name?.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) || '?';

  return (
    <div className="min-h-screen bg-cream pt-24 pb-16">
      <div className="max-w-5xl mx-auto px-4">
        {/* Seller Header */}
        <div className="bg-white rounded-3xl p-8 border border-light-gray mb-6">
          <div className="flex items-center gap-6 flex-wrap">
            <div className="w-24 h-24 bg-gold/20 rounded-full flex items-center justify-center text-4xl font-bold text-gold flex-shrink-0">{initials}</div>
            <div className="flex-1">
              <div className="flex items-center gap-3 flex-wrap mb-2">
                <h1 className="text-2xl font-bold text-obsidian">{seller.full_name}</h1>
                {seller.is_verified && <span className="flex items-center gap-1 text-blue-600 text-sm font-medium"><BadgeCheck className="w-4 h-4" /> Verified Seller</span>}
              </div>
              <div className="flex items-center gap-4 text-sm text-warm-gray flex-wrap">
                <span className="flex items-center gap-1"><MapPin className="w-4 h-4" />{seller.state}</span>
                <span className="flex items-center gap-1"><Package className="w-4 h-4" />{listings.length} active listings</span>
                <span className="flex items-center gap-1"><Calendar className="w-4 h-4" />Member since {new Date(seller.created_at).toLocaleDateString('en-NG', { month: 'long', year: 'numeric' })}</span>
              </div>
              <div className="flex items-center gap-2 mt-3">
                <div className="flex gap-0.5">{[1,2,3,4,5].map(s => <Star key={s} className={`w-4 h-4 ${s <= Math.round(avgRating) ? 'text-gold fill-gold' : 'text-light-gray'}`} />)}</div>
                <span className="text-sm font-medium text-obsidian">{avgRating.toFixed(1)}</span>
                <span className="text-sm text-warm-gray">({reviews.length} reviews)</span>
                <span className="text-sm text-warm-gray">· {seller.total_sales} sales</span>
              </div>
            </div>
            <div className="flex flex-col gap-2 flex-shrink-0">
              <Button onClick={() => { if (!user) { openAuthModal('signin'); } else setMsgOpen(true); }} className="bg-obsidian text-gold hover:bg-obsidian/90 gap-2"><MessageCircle className="w-4 h-4" /> Message Seller</Button>
              {seller.phone && <a href={`tel:${seller.phone}`}><Button variant="outline" className="w-full gap-2"><Phone className="w-4 h-4" /> Call Seller</Button></a>}
            </div>
          </div>
        </div>

        {/* Message Modal */}
        {msgOpen && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl p-6 max-w-sm w-full shadow-2xl">
              <h3 className="font-bold text-obsidian mb-4">Message {seller.full_name}</h3>
              <textarea value={msgContent} onChange={e => setMsgContent(e.target.value)} rows={4} placeholder="Hi, I'm interested in one of your listings..." className="w-full px-4 py-3 rounded-xl border border-input text-sm focus:outline-none focus:ring-2 focus:ring-gold/50 resize-none mb-3" />
              <div className="flex gap-2">
                <Button variant="outline" className="flex-1" onClick={() => setMsgOpen(false)}>Cancel</Button>
                <Button className="flex-1 bg-obsidian text-gold" onClick={sendMessage}>Send Message</Button>
              </div>
            </div>
          </div>
        )}

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          <button onClick={() => setActiveTab('listings')} className={`px-5 py-2.5 rounded-xl font-medium text-sm transition-all ${activeTab === 'listings' ? 'bg-obsidian text-gold' : 'bg-white border border-light-gray text-warm-gray'}`}>Listings ({listings.length})</button>
          <button onClick={() => setActiveTab('reviews')} className={`px-5 py-2.5 rounded-xl font-medium text-sm transition-all ${activeTab === 'reviews' ? 'bg-obsidian text-gold' : 'bg-white border border-light-gray text-warm-gray'}`}>Reviews ({reviews.length})</button>
        </div>

        {activeTab === 'listings' ? (
          listings.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-3xl border border-light-gray"><Package className="w-16 h-16 text-light-gray mx-auto mb-4" /><p className="font-bold text-obsidian">No active listings</p></div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {listings.map(l => (
                <Link key={l.id} to={`/listing/${l.id}`} className="bg-white rounded-2xl overflow-hidden border border-light-gray hover:border-gold/30 hover:shadow transition-all group">
                  <div className="aspect-square overflow-hidden"><img src={l.images?.[0] || '/images/listing-phone.jpg'} alt={l.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" /></div>
                  <div className="p-3"><p className="font-bold text-obsidian text-sm">{formatNaira(l.price)}</p><p className="text-xs text-warm-gray line-clamp-1 mt-0.5">{l.title}</p></div>
                </Link>
              ))}
            </div>
          )
        ) : (
          reviews.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-3xl border border-light-gray"><Star className="w-16 h-16 text-light-gray mx-auto mb-4" /><p className="font-bold text-obsidian">No reviews yet</p></div>
          ) : (
            <div className="space-y-4">
              {reviews.map(r => (
                <div key={r.id} className="bg-white rounded-2xl p-5 border border-light-gray">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-9 h-9 bg-gold/20 rounded-full flex items-center justify-center text-sm font-bold text-gold">{r.reviewer?.full_name?.[0]}</div>
                    <div><p className="font-medium text-obsidian text-sm">{r.reviewer?.full_name}</p><div className="flex gap-0.5">{[1,2,3,4,5].map(s => <Star key={s} className={`w-3 h-3 ${s <= r.rating ? 'text-gold fill-gold' : 'text-light-gray'}`} />)}</div></div>
                    <span className="text-xs text-warm-gray ml-auto">{new Date(r.created_at).toLocaleDateString('en-NG')}</span>
                  </div>
                  {r.comment && <p className="text-sm text-warm-gray">{r.comment}</p>}
                </div>
              ))}
            </div>
          )
        )}
      </div>
    </div>
  );
}
