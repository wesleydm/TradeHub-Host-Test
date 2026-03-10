import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Upload, X, ImageIcon, Loader2, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/contexts/AuthContext';
import { supabase, formatNaira } from '@/lib/supabase';
import { nigerianStates } from '@/lib/states';
import { toast } from 'sonner';

const schema = z.object({
  title: z.string().min(10, 'Title must be at least 10 characters').max(100, 'Max 100 characters'),
  category_id: z.string().min(1, 'Please select a category'),
  condition: z.string().min(1, 'Please select condition'),
  price: z.number({ invalid_type_error: 'Enter a valid price' }).positive('Price must be greater than 0'),
  original_price: z.number().optional(),
  state: z.string().min(1, 'Please select your state'),
  city: z.string().min(2, 'Enter your city'),
  description: z.string().min(30, 'Description must be at least 30 characters').max(2000),
});

type FormData = z.infer<typeof schema>;

const CATEGORIES = [
  { id: 1, name: 'Electronics & Tech' },
  { id: 2, name: 'Vehicles & Transport' },
  { id: 3, name: 'Property & Real Estate' },
  { id: 4, name: 'Fashion & Beauty' },
  { id: 5, name: 'Home & Garden' },
  { id: 6, name: 'Jobs & Services' },
  { id: 7, name: 'Agriculture & Food' },
  { id: 8, name: 'Sports & Leisure' },
];

export default function PostAd() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [images, setImages] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const { register, handleSubmit, watch, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const descLen = watch('description')?.length || 0;

  const handleFiles = (files: FileList | null) => {
    if (!files) return;
    const valid = Array.from(files).filter(f => f.type.startsWith('image/')).slice(0, 10 - images.length);
    if (images.length + valid.length > 10) { toast.error('Maximum 10 images allowed'); return; }
    setImages(prev => [...prev, ...valid]);
    valid.forEach(f => {
      const reader = new FileReader();
      reader.onload = e => setPreviews(prev => [...prev, e.target?.result as string]);
      reader.readAsDataURL(f);
    });
  };

  const removeImage = (i: number) => {
    setImages(prev => prev.filter((_, idx) => idx !== i));
    setPreviews(prev => prev.filter((_, idx) => idx !== i));
  };

  const uploadImages = async (): Promise<string[]> => {
    if (images.length === 0) return [];
    const urls: string[] = [];
    for (const img of images) {
      const ext = img.name.split('.').pop();
      const name = `${user!.id}/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
      const { error } = await supabase.storage.from('listing-images').upload(name, img);
      if (!error) {
        const { data } = supabase.storage.from('listing-images').getPublicUrl(name);
        urls.push(data.publicUrl);
      }
    }
    return urls;
  };

  const onSubmit = async (data: FormData) => {
    if (!user) { toast.error('Please sign in to post an ad'); return; }
    if (images.length === 0) { toast.error('Please upload at least 1 image'); return; }
    setUploading(true);
    try {
      const imageUrls = await uploadImages();
      const { error } = await supabase.from('listings').insert({
        seller_id: user.id,
        title: data.title,
        description: data.description,
        price: data.price,
        original_price: data.original_price || null,
        category_id: parseInt(data.category_id),
        condition: data.condition,
        state: data.state,
        city: data.city,
        images: imageUrls,
        status: 'active',
      });
      if (error) { toast.error('Failed to post listing: ' + error.message); return; }
      toast.success('Your listing is live! 🎉');
      navigate('/seller');
    } catch {
      toast.error('Something went wrong. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="min-h-screen bg-cream pt-24 pb-16">
      <div className="max-w-3xl mx-auto px-4">
        <div className="mb-8">
          <h1 className="font-display text-3xl font-bold text-obsidian">Post Your Ad</h1>
          <p className="text-warm-gray mt-2">Fill in the details below to list your item. Great photos and clear descriptions sell faster.</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Images */}
          <div className="bg-white rounded-3xl p-6 border border-light-gray">
            <h2 className="font-bold text-obsidian text-lg mb-4 flex items-center gap-2"><ImageIcon className="w-5 h-5 text-gold" /> Photos ({images.length}/10)</h2>
            <div
              className="border-2 border-dashed border-light-gray rounded-2xl p-8 text-center cursor-pointer hover:border-gold transition-colors"
              onClick={() => fileRef.current?.click()}
              onDragOver={e => e.preventDefault()}
              onDrop={e => { e.preventDefault(); handleFiles(e.dataTransfer.files); }}
            >
              <Upload className="w-10 h-10 text-warm-gray mx-auto mb-3" />
              <p className="font-medium text-obsidian">Drop images here or click to upload</p>
              <p className="text-sm text-warm-gray mt-1">JPEG, PNG, WebP — up to 10 photos</p>
              <input ref={fileRef} type="file" accept="image/*" multiple hidden onChange={e => handleFiles(e.target.files)} />
            </div>
            {previews.length > 0 && (
              <div className="grid grid-cols-4 gap-3 mt-4">
                {previews.map((p, i) => (
                  <div key={i} className="relative aspect-square rounded-xl overflow-hidden">
                    <img src={p} alt="" className="w-full h-full object-cover" />
                    <button type="button" onClick={() => removeImage(i)} className="absolute top-1 right-1 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600">
                      <X className="w-3 h-3" />
                    </button>
                    {i === 0 && <div className="absolute bottom-1 left-1 bg-gold text-obsidian text-xs px-2 py-0.5 rounded-full font-bold">Main</div>}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Basic Info */}
          <div className="bg-white rounded-3xl p-6 border border-light-gray space-y-4">
            <h2 className="font-bold text-obsidian text-lg">Listing Details</h2>
            <div>
              <Label>Title *</Label>
              <Input {...register('title')} placeholder="e.g. iPhone 15 Pro Max 256GB Space Black" className="mt-1" />
              {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title.message}</p>}
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Category *</Label>
                <select {...register('category_id')} className="mt-1 w-full h-10 px-3 rounded-xl border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-gold/50">
                  <option value="">Select category</option>
                  {CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
                {errors.category_id && <p className="text-red-500 text-xs mt-1">{errors.category_id.message}</p>}
              </div>
              <div>
                <Label>Condition *</Label>
                <select {...register('condition')} className="mt-1 w-full h-10 px-3 rounded-xl border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-gold/50">
                  <option value="">Select condition</option>
                  {['New', 'Like New', 'Good', 'Fair', 'Poor'].map(c => <option key={c} value={c}>{c}</option>)}
                </select>
                {errors.condition && <p className="text-red-500 text-xs mt-1">{errors.condition.message}</p>}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Price (₦) *</Label>
                <Input type="number" {...register('price', { valueAsNumber: true })} placeholder="1250000" className="mt-1" />
                {errors.price && <p className="text-red-500 text-xs mt-1">{errors.price.message}</p>}
              </div>
              <div>
                <Label>Original Price (₦) <span className="text-warm-gray text-xs">(optional — shows "Sale")</span></Label>
                <Input type="number" {...register('original_price', { valueAsNumber: true })} placeholder="1450000" className="mt-1" />
              </div>
            </div>
            <div>
              <Label>Description * <span className="text-warm-gray text-xs">{descLen}/2000</span></Label>
              <textarea {...register('description')} rows={5} placeholder="Describe your item in detail — condition, age, features, reason for selling..." className="mt-1 w-full px-4 py-3 rounded-xl border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-gold/50 resize-none" />
              {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description.message}</p>}
            </div>
          </div>

          {/* Location */}
          <div className="bg-white rounded-3xl p-6 border border-light-gray space-y-4">
            <h2 className="font-bold text-obsidian text-lg">Location</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>State *</Label>
                <select {...register('state')} className="mt-1 w-full h-10 px-3 rounded-xl border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-gold/50">
                  <option value="">Select state</option>
                  {nigerianStates.filter(s => s !== 'All Nigeria').map(s => <option key={s} value={s}>{s}</option>)}
                </select>
                {errors.state && <p className="text-red-500 text-xs mt-1">{errors.state.message}</p>}
              </div>
              <div>
                <Label>City *</Label>
                <Input {...register('city')} placeholder="e.g. Lekki, Ikeja" className="mt-1" />
                {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city.message}</p>}
              </div>
            </div>
          </div>

          <Button type="submit" disabled={isSubmitting || uploading} className="w-full bg-gold text-obsidian hover:bg-gold/90 font-bold py-4 text-base rounded-2xl">
            {isSubmitting || uploading ? (
              <><Loader2 className="w-5 h-5 animate-spin mr-2" /> {uploading ? 'Uploading images...' : 'Publishing...'}</>
            ) : (
              <><CheckCircle className="w-5 h-5 mr-2" /> Publish Listing</>
            )}
          </Button>
        </form>
      </div>
    </div>
  );
}
