import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MapPin, Clock, Eye, Heart, BadgeCheck, Phone, MessageCircle, Star, Share2, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { supabase, formatNaira } from '@/lib/supabase';       // values
import type { Listing, Review } from '@/lib/supabase';         // types
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';

export default function ListingDetail() {
  const { id } = useParams<{ id: string }>();
  const { user, profile, openAuthModal } = useAuth();
  const [listing, setListing] = useState<Listing | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [related, setRelated] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentImg, setCurrentImg] = useState(0);
  const [saved, setSaved] = useState(false);
  const [msgContent, setMsgContent] = useState('');
  const [sendingMsg, setSendingMsg] = useState(false);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);

  useEffect(() => {
    if (id) fetchAll();
  }, [id]);

  const fetchAll = async () => {
    setLoading(true);
    const { data } = await supabase.from('listings').select('*, seller:profiles(*), category:categories(*)').eq('id', id!).single();
    if (data) {
      setListing(data as Listing);
      await supabase.from('listings').update({ views: (data.views || 0) + 1 }).eq('id', id!);
      const [rv, rl] = await Promise.all([
        supabase.from('reviews').select('*, reviewer:profiles(full_name, avatar_url)').eq('seller_id', (data as Listing).seller_id).order('created_at', { ascending: false }),
        supabase.from('listings').select('*, seller:profiles(full_name, is_verified)').eq('category_id', data.category_id).eq('status', 'active').neq('id', id!).limit(4),
      ]);
      setReviews((rv.data as Review[]) || []);
      setRelated((rl.data as Listing[]) || []);
      if (user) {
        const { data: sv } = await supabase.from('saved_listings').select('id').match({ user_id: user.id, listing_id: id! }).single();
        setSaved(!!sv);
      }
    }
    setLoading(false);
  };

  const toggleSave = async () => {
    if (!user) { openAuthModal('signin'); return; }
    if (saved) {
      await supabase.from('saved_listings').delete().match({ user_id: user.id, listing_id: id! });
      setSaved(false); toast.success('Removed from wishlist');
    } else {
      await supabase.from('saved_listings').insert({ user_id: user.id, listing_id: id! });
      setSaved(true); toast.success('Saved to wishlist ❤️');
    }
  };

  const sendMessage = async () => {
    if (!user) { openAuthModal('signin'); return; }
    if (!msgContent.trim()) return;
    setSendingMsg(true);
    await supabase.from('messages').insert({ listing_id: id!, sender_id: user.id, receiver_id: listing!.seller_id, content: msgContent });
    setMsgContent(''); toast.success('Message sent to seller!');
    setSendingMsg(false);
  };

  const submitReview = async () => {
    if (!user) { openAuthModal('signin'); return; }
    setSubmittingReview(true);
    const { error } = await supabase.from('reviews').insert({ reviewer_id: user.id, seller_id: listing!.seller_id, listing_id: id!, rating: reviewRating, comment: reviewComment });
    if (!error) { toast.success('Review submitted!'); setReviewComment(''); fetchAll(); }
    setSubmittingReview(false);
  };

  const shareListin = () => { navigator.clipboard.writeText(window.location.href); toast.success('Link copied to clipboard!'); };

  if (loading) return <div className="min-h-screen bg-cream pt-24 flex items-center justify-center"><div className="animate-spin w-8 h-8 border-4 border-gold border-t-transparent rounded-full" /></div>;
  if (!listing) return <div className="min-h-screen bg-cream pt-24 flex items-center justify-center"><p className="text-warm-gray">Listing not found</p></div>;

  const images = listing.images?.length ? listing.images : ['/images/listing-phone.jpg'];
  const avgRating = reviews.length ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length : 0;

  return (
    <div className="min-h-screen bg-cream pt-24 pb-16">
      <div className="max-w-6xl mx-auto px-4">
        <Link to="/browse" className="inline-flex items-center gap-2 text-warm-gray hover:text-obsidian mb-6 text-sm"><ChevronLeft className="w-4 h-4" /> Back to listings</Link>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Left: Images + Details */}
          <div className="lg:col-span-3 space-y-6">
            {/* Gallery */}
            <div className="bg-white rounded-3xl overflow-hidden border border-light-gray">
              <div className="relative aspect-square">
                <img src={images[currentImg]} alt={listing.title} className="w-full h-full object-cover" />
                {images.length > 1 && (
                  <>
                    <button onClick={() => setCurrentImg(i => (i - 1 + images.length) % images.length)} className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center shadow hover:bg-white"><ChevronLeft className="w-5 h-5" /></button>
                    <button onClick={() => setCurrentImg(i => (i + 1) % images.length)} className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center shadow hover:bg-white"><ChevronRight className="w-5 h-5" /></button>
                  </>
                )}
                {listing.is_featured && <div className="absolute top-4 left-4 bg-gold text-obsidian text-sm font-bold px-3 py-1 rounded-full">⭐ Featured</div>}
              </div>
              {images.length > 1 && (
                <div className="flex gap-2 p-3 overflow-x-auto">
                  {images.map((img, i) => (
                    <button key={i} onClick={() => setCurrentImg(i)} className={`flex-shrink-0 w-16 h-16 rounded-xl overflow-hidden border-2 transition-all ${i === currentImg ? 'border-gold' : 'border-transparent'}`}>
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Details */}
            <div className="bg-white rounded-3xl p-6 border border-light-gray">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-baseline gap-3">
                    <span className="text-3xl font-bold text-obsidian">{formatNaira(listing.price)}</span>
                    {listing.original_price && <span className="text-warm-gray line-through text-lg">{formatNaira(listing.original_price)}</span>}
                  </div>
                  <h1 className="text-xl font-bold text-obsidian mt-2">{listing.title}</h1>
                </div>
                <div className="flex gap-2">
                  <button onClick={shareListin} className="w-10 h-10 bg-light-gray rounded-full flex items-center justify-center hover:bg-gold/20 transition-colors"><Share2 className="w-4 h-4" /></button>
                  <button onClick={toggleSave} className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${saved ? 'bg-red-500 text-white' : 'bg-light-gray hover:text-red-500'}`}><Heart className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} /></button>
                </div>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
                {[['Category', (listing.category as any)?.name || '—'], ['Condition', listing.condition || '—'], ['Location', `${listing.city || ''}, ${listing.state}`], ['Views', listing.views.toLocaleString()]].map(([k, v]) => (
                  <div key={k} className="bg-light-gray/50 rounded-xl p-3"><p className="text-xs text-warm-gray">{k}</p><p className="font-medium text-obsidian text-sm mt-0.5">{v}</p></div>
                ))}
              </div>
              <div>
                <h3 className="font-bold text-obsidian mb-2">Description</h3>
                <p className="text-warm-gray text-sm leading-relaxed whitespace-pre-line">{listing.description}</p>
              </div>
              <p className="text-xs text-warm-gray mt-4 flex items-center gap-1"><Clock className="w-3 h-3" /> Posted {new Date(listing.created_at).toLocaleDateString('en-NG', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
            </div>
          </div>

          {/* Right: Seller + Contact */}
          <div className="lg:col-span-2 space-y-5">
            <div className="bg-white rounded-3xl p-6 border border-light-gray">
              <h3 className="font-bold text-obsidian mb-4">Seller Information</h3>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-14 h-14 bg-gold/20 rounded-full flex items-center justify-center text-xl font-bold text-gold">{listing.seller?.full_name?.[0] || '?'}</div>
                <div>
                  <p className="font-bold text-obsidian flex items-center gap-1">{listing.seller?.full_name}{listing.seller?.is_verified && <BadgeCheck className="w-4 h-4 text-blue-500" />}</p>
                  <div className="flex items-center gap-1"><Star className="w-3 h-3 text-gold fill-gold" /><span className="text-sm text-warm-gray">{listing.seller?.seller_rating?.toFixed(1) || '0.0'} · {listing.seller?.total_sales || 0} sales</span></div>
                  <p className="text-xs text-warm-gray flex items-center gap-1"><MapPin className="w-3 h-3" /> {listing.seller?.state}</p>
                </div>
              </div>
              <Link to={`/seller/${listing.seller_id}`} className="text-sm text-gold hover:underline block mb-4">View seller profile →</Link>
              <div className="space-y-3">
                <div>
                  <textarea value={msgContent} onChange={e => setMsgContent(e.target.value)} rows={3} placeholder="Hi, is this item still available?" className="w-full px-4 py-3 rounded-xl border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-gold/50 resize-none" />
                  <Button onClick={sendMessage} disabled={sendingMsg || !msgContent.trim()} className="w-full bg-obsidian text-gold hover:bg-obsidian/90 mt-2 gap-2">
                    <MessageCircle className="w-4 h-4" /> {sendingMsg ? 'Sending...' : 'Send Message'}
                  </Button>
                </div>
                {listing.seller?.phone && (
                  <a href={`tel:${listing.seller.phone}`} className="flex items-center justify-center gap-2 w-full py-3 rounded-xl border border-light-gray hover:border-gold hover:bg-gold/5 transition-all text-sm font-medium text-obsidian">
                    <Phone className="w-4 h-4 text-gold" /> Call Seller
                  </a>
                )}
              </div>
            </div>

            {/* Safety Tips */}
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4">
              <p className="font-semibold text-amber-800 text-sm mb-2">🛡️ Safety Tips</p>
              <ul className="text-xs text-amber-700 space-y-1">
                <li>• Meet in a busy public place</li>
                <li>• Never pay before seeing the item</li>
                <li>• Don't share your bank PIN or OTP</li>
                <li>• Report suspicious sellers to us</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Reviews */}
        <div className="mt-10 bg-white rounded-3xl p-6 border border-light-gray">
          <h3 className="font-bold text-obsidian text-xl mb-2">Seller Reviews</h3>
          <div className="flex items-center gap-3 mb-6">
            <span className="text-4xl font-bold text-obsidian">{avgRating.toFixed(1)}</span>
            <div><div className="flex gap-1">{[1,2,3,4,5].map(s => <Star key={s} className={`w-5 h-5 ${s <= Math.round(avgRating) ? 'text-gold fill-gold' : 'text-light-gray'}`} />)}</div><p className="text-sm text-warm-gray">{reviews.length} reviews</p></div>
          </div>
          {reviews.length === 0 ? <p className="text-warm-gray">No reviews yet for this seller.</p> : (
            <div className="space-y-4 mb-6">
              {reviews.map(r => (
                <div key={r.id} className="border-b border-light-gray pb-4">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-9 h-9 bg-gold/20 rounded-full flex items-center justify-center text-sm font-bold text-gold">{r.reviewer?.full_name?.[0]}</div>
                    <div><p className="font-medium text-obsidian text-sm">{r.reviewer?.full_name}</p><div className="flex gap-0.5">{[1,2,3,4,5].map(s => <Star key={s} className={`w-3 h-3 ${s <= r.rating ? 'text-gold fill-gold' : 'text-light-gray'}`} />)}</div></div>
                    <span className="text-xs text-warm-gray ml-auto">{new Date(r.created_at).toLocaleDateString('en-NG')}</span>
                  </div>
                  {r.comment && <p className="text-sm text-warm-gray pl-12">{r.comment}</p>}
                </div>
              ))}
            </div>
          )}
          {user && user.id !== listing.seller_id && (
            <div className="bg-light-gray/50 rounded-2xl p-4">
              <h4 className="font-bold text-obsidian mb-3">Leave a Review</h4>
              <div className="flex gap-2 mb-3">{[1,2,3,4,5].map(s => <button key={s} onClick={() => setReviewRating(s)} className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${s <= reviewRating ? 'text-gold' : 'text-light-gray'}`}><Star className={`w-5 h-5 ${s <= reviewRating ? 'fill-gold' : ''}`} /></button>)}</div>
              <textarea value={reviewComment} onChange={e => setReviewComment(e.target.value)} rows={3} placeholder="Share your experience with this seller..." className="w-full px-4 py-3 rounded-xl border border-input text-sm focus:outline-none focus:ring-2 focus:ring-gold/50 resize-none mb-2" />
              <Button onClick={submitReview} disabled={submittingReview} className="bg-gold text-obsidian hover:bg-gold/90">{submittingReview ? 'Submitting...' : 'Submit Review'}</Button>
            </div>
          )}
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div className="mt-10">
            <h3 className="font-bold text-obsidian text-xl mb-5">Similar Listings</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {related.map(l => (
                <Link key={l.id} to={`/listing/${l.id}`} className="bg-white rounded-2xl overflow-hidden border border-light-gray hover:border-gold/30 hover:shadow transition-all">
                  <div className="aspect-square overflow-hidden"><img src={l.images?.[0] || '/images/listing-phone.jpg'} alt={l.title} className="w-full h-full object-cover" /></div>
                  <div className="p-3"><p className="font-bold text-obsidian text-sm">{formatNaira(l.price)}</p><p className="text-xs text-warm-gray line-clamp-1">{l.title}</p></div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
