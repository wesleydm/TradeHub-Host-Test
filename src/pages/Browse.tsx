import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, Filter, MapPin, Clock, BadgeCheck, Heart, X, SlidersHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { supabase, formatNaira } from '@/lib/supabase';
import type { Listing } from '@/lib/supabase';
import { nigerianStates } from '@/lib/states';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';

const CATEGORIES = [
  { id: 1, name: 'Electronics & Tech', slug: 'electronics' },
  { id: 2, name: 'Vehicles & Transport', slug: 'vehicles' },
  { id: 3, name: 'Property & Real Estate', slug: 'property' },
  { id: 4, name: 'Fashion & Beauty', slug: 'fashion' },
  { id: 5, name: 'Home & Garden', slug: 'home-garden' },
  { id: 6, name: 'Jobs & Services', slug: 'services' },
  { id: 7, name: 'Agriculture & Food', slug: 'agriculture' },
  { id: 8, name: 'Sports & Leisure', slug: 'sports' },
];

const CONDITIONS = ['New', 'Like New', 'Good', 'Fair', 'Poor'];

export default function Browse() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { user, openAuthModal } = useAuth();
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [showFilters, setShowFilters] = useState(false);
  const [page, setPage] = useState(1);
  const PER_PAGE = 20;

  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [selectedCategories, setSelectedCategories] = useState<number[]>([]);
  const [selectedState, setSelectedState] = useState('');
  const [selectedConditions, setSelectedConditions] = useState<string[]>([]);
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [sortBy, setSortBy] = useState('created_at:desc');
  const [saved, setSaved] = useState<string[]>([]);

  useEffect(() => { fetchListings(); }, [query, selectedCategories, selectedState, selectedConditions, minPrice, maxPrice, sortBy, page]);

  const fetchListings = async () => {
    setLoading(true);
    try {
      let q = supabase.from('listings').select('*, seller:profiles(full_name, is_verified, seller_rating), category:categories(name)', { count: 'exact' }).eq('status', 'active');
      if (query) q = q.ilike('title', `%${query}%`);
      if (selectedCategories.length) q = q.in('category_id', selectedCategories);
      if (selectedState && selectedState !== 'All Nigeria') q = q.eq('state', selectedState);
      if (selectedConditions.length) q = q.in('condition', selectedConditions);
      if (minPrice) q = q.gte('price', parseFloat(minPrice));
      if (maxPrice) q = q.lte('price', parseFloat(maxPrice));
      const [field, dir] = sortBy.split(':');
      q = q.order(field, { ascending: dir === 'asc' }).range((page - 1) * PER_PAGE, page * PER_PAGE - 1);
      const { data, count, error } = await q;
      if (!error) { setListings((data as Listing[]) || []); setTotal(count || 0); }
    } catch {}
    setLoading(false);
  };

  const toggleSave = async (listingId: string) => {
    if (!user) { openAuthModal('signin'); return; }
    if (saved.includes(listingId)) {
      await supabase.from('saved_listings').delete().match({ user_id: user.id, listing_id: listingId });
      setSaved(prev => prev.filter(id => id !== listingId));
    } else {
      await supabase.from('saved_listings').insert({ user_id: user.id, listing_id: listingId });
      setSaved(prev => [...prev, listingId]);
      toast.success('Saved to wishlist');
    }
  };

  const clearFilters = () => { setSelectedCategories([]); setSelectedState(''); setSelectedConditions([]); setMinPrice(''); setMaxPrice(''); setQuery(''); setPage(1); };

  const totalPages = Math.ceil(total / PER_PAGE);

  return (
    <div className="min-h-screen bg-cream pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="mb-6">
          <div className="flex gap-3 mb-4">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-warm-gray" />
              <input value={query} onChange={e => { setQuery(e.target.value); setPage(1); }} placeholder="Search listings..." className="w-full pl-12 pr-4 py-3 bg-white border border-light-gray rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-gold/50" />
              {query && <button onClick={() => setQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2"><X className="w-4 h-4 text-warm-gray" /></button>}
            </div>
            <Button variant="outline" onClick={() => setShowFilters(!showFilters)} className="gap-2"><SlidersHorizontal className="w-4 h-4" /> Filters</Button>
          </div>
          <div className="flex items-center justify-between">
            <p className="text-warm-gray text-sm">{loading ? 'Loading...' : `${total.toLocaleString()} listings found`}</p>
            <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="text-sm border border-light-gray rounded-xl px-3 py-2 bg-white focus:outline-none">
              <option value="created_at:desc">Newest First</option>
              <option value="price:asc">Price: Low to High</option>
              <option value="price:desc">Price: High to Low</option>
              <option value="views:desc">Most Viewed</option>
            </select>
          </div>
        </div>

        <div className="flex gap-6">
          {/* Sidebar Filters */}
          {showFilters && (
            <div className="w-72 flex-shrink-0">
              <div className="bg-white rounded-3xl p-5 border border-light-gray sticky top-24">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-obsidian">Filters</h3>
                  <button onClick={clearFilters} className="text-xs text-gold hover:underline">Clear All</button>
                </div>
                <div className="space-y-5">
                  <div>
                    <p className="font-medium text-obsidian text-sm mb-2">Category</p>
                    {CATEGORIES.map(c => (
                      <label key={c.id} className="flex items-center gap-2 py-1 cursor-pointer">
                        <input type="checkbox" checked={selectedCategories.includes(c.id)} onChange={e => { setSelectedCategories(prev => e.target.checked ? [...prev, c.id] : prev.filter(id => id !== c.id)); setPage(1); }} className="accent-gold" />
                        <span className="text-sm text-obsidian">{c.name}</span>
                      </label>
                    ))}
                  </div>
                  <div>
                    <p className="font-medium text-obsidian text-sm mb-2">State</p>
                    <select value={selectedState} onChange={e => { setSelectedState(e.target.value); setPage(1); }} className="w-full text-sm border border-light-gray rounded-xl px-3 py-2 focus:outline-none">
                      <option value="">All States</option>
                      {nigerianStates.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                  <div>
                    <p className="font-medium text-obsidian text-sm mb-2">Price Range (₦)</p>
                    <div className="flex gap-2">
                      <input type="number" value={minPrice} onChange={e => setMinPrice(e.target.value)} placeholder="Min" className="w-full text-sm border border-light-gray rounded-xl px-3 py-2 focus:outline-none" />
                      <input type="number" value={maxPrice} onChange={e => setMaxPrice(e.target.value)} placeholder="Max" className="w-full text-sm border border-light-gray rounded-xl px-3 py-2 focus:outline-none" />
                    </div>
                  </div>
                  <div>
                    <p className="font-medium text-obsidian text-sm mb-2">Condition</p>
                    {CONDITIONS.map(c => (
                      <label key={c} className="flex items-center gap-2 py-1 cursor-pointer">
                        <input type="checkbox" checked={selectedConditions.includes(c)} onChange={e => setSelectedConditions(prev => e.target.checked ? [...prev, c] : prev.filter(x => x !== c))} className="accent-gold" />
                        <span className="text-sm text-obsidian">{c}</span>
                      </label>
                    ))}
                  </div>
                  <Button onClick={fetchListings} className="w-full bg-obsidian text-gold">Apply Filters</Button>
                </div>
              </div>
            </div>
          )}

          {/* Listings Grid */}
          <div className="flex-1">
            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="bg-white rounded-3xl overflow-hidden animate-pulse">
                    <div className="aspect-square bg-light-gray" />
                    <div className="p-4 space-y-2">
                      <div className="h-4 bg-light-gray rounded w-3/4" />
                      <div className="h-3 bg-light-gray rounded w-1/2" />
                    </div>
                  </div>
                ))}
              </div>
            ) : listings.length === 0 ? (
              <div className="text-center py-20">
                <Filter className="w-16 h-16 text-warm-gray mx-auto mb-4" />
                <h3 className="font-bold text-obsidian text-xl mb-2">No listings found</h3>
                <p className="text-warm-gray">Try adjusting your filters or search terms</p>
                <Button onClick={clearFilters} className="mt-4 bg-gold text-obsidian">Clear Filters</Button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {listings.map(listing => (
                    <div key={listing.id} className="group bg-white rounded-3xl overflow-hidden border border-light-gray hover:border-gold/30 hover:shadow-lg transition-all duration-300">
                      <div className="relative aspect-square overflow-hidden">
                        <Link to={`/listing/${listing.id}`}>
                          <img src={listing.images?.[0] || '/images/listing-phone.jpg'} alt={listing.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                        </Link>
                        <button onClick={() => toggleSave(listing.id)} className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center transition-all ${saved.includes(listing.id) ? 'bg-red-500 text-white' : 'bg-white/90 text-warm-gray hover:text-red-500'}`}>
                          <Heart className={`w-4 h-4 ${saved.includes(listing.id) ? 'fill-current' : ''}`} />
                        </button>
                        {listing.is_featured && <div className="absolute top-3 left-3 bg-gold text-obsidian text-xs font-bold px-2 py-1 rounded-full">Featured</div>}
                      </div>
                      <div className="p-4">
                        <div className="text-xl font-bold text-obsidian mb-1">{formatNaira(listing.price)}</div>
                        <Link to={`/listing/${listing.id}`}><h3 className="font-medium text-obsidian hover:text-gold transition-colors line-clamp-1 mb-2">{listing.title}</h3></Link>
                        <div className="flex items-center gap-3 text-xs text-warm-gray">
                          <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{listing.state}</span>
                          <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{new Date(listing.created_at).toLocaleDateString('en-NG', { day: 'numeric', month: 'short' })}</span>
                        </div>
                        {listing.seller && (
                          <div className="flex items-center gap-2 mt-3 pt-3 border-t border-light-gray">
                            <div className="w-7 h-7 bg-gold/20 rounded-full flex items-center justify-center text-xs font-bold text-gold">{listing.seller.full_name?.[0] || '?'}</div>
                            <span className="text-xs text-obsidian flex items-center gap-1">{listing.seller.full_name}{listing.seller.is_verified && <BadgeCheck className="w-3 h-3 text-blue-500" />}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
                {totalPages > 1 && (
                  <div className="flex justify-center gap-2 mt-8">
                    <Button variant="outline" disabled={page === 1} onClick={() => setPage(p => p - 1)}>Previous</Button>
                    <span className="flex items-center px-4 text-sm text-warm-gray">Page {page} of {totalPages}</span>
                    <Button variant="outline" disabled={page === totalPages} onClick={() => setPage(p => p + 1)}>Next</Button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
