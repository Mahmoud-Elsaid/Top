import { useState, useEffect, useCallback } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { useQueryClient } from '@tanstack/react-query';
import { Button } from '@/dashboard/components/ui/button';
import { Input } from '@/dashboard/components/ui/input';
import { Label } from '@/dashboard/components/ui/label';
import { Textarea } from '@/dashboard/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/dashboard/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/dashboard/components/ui/tabs';
import { footerApi } from '@/dashboard/services/footerApi';
import { FooterDto } from '@/dashboard/types/settings';
import { toast } from 'sonner';
import {
    Loader2,
    Plus,
    Trash2,
    Save,
    Upload,
    LayoutTemplate,
    Building2,
    LifeBuoy,
    Phone,
    Info,
    RefreshCw,
    ShieldCheck,
    FileText,
    Undo2,
    MapPin,
    MessageCircle,
    Clock
} from 'lucide-react';
import { PolicyEditor } from '@/dashboard/components/settings/PolicyEditor';
import { getFullImageUrl } from '@/lib/utils';

export function SocialSettingsPage() {
    const queryClient = useQueryClient();
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [logoPreview, setLogoPreview] = useState<string | null>(null);
    const [aboutImagePreview, setAboutImagePreview] = useState<string | null>(null);

    const [logoFile, setLogoFile] = useState<File | null>(null);
    const [aboutImageFile, setAboutImageFile] = useState<File | null>(null);

    const { register, control, handleSubmit, reset, setValue, watch, formState: { errors } } = useForm<FooterDto>({
        defaultValues: {
            companyName: '',
            description: '',
            contact: {
                address: '', city: '', country: '',
                phone: '', secondaryPhone: '',
                email: '', secondaryEmail: '',
                whatsAppNumber: '',
                workingHoursWeekdays: '', workingHoursFriday: '',
                locationUrl: ''
            },
            aboutUs: { title: '', description: '', mission: '', vision: '', values: [] },
            companyLinks: [],
            supportLinks: [],
            privacyPolicy: { title: '', introduction: '', sections: [] },
            termsOfService: { title: '', introduction: '', sections: [] },
            returnsPolicy: { title: '', introduction: '', sections: [] }
        }
    });

    const { fields: companyLinkFields, append: appendCompanyLink, remove: removeCompanyLink } = useFieldArray({
        control,
        name: "companyLinks"
    });

    const { fields: supportLinkFields, append: appendSupportLink, remove: removeSupportLink } = useFieldArray({
        control,
        name: "supportLinks"
    });

    const [aboutUsValues, setAboutUsValues] = useState<string[]>([]);

    const loadSettings = useCallback(async () => {
        try {
            setIsLoading(true);
            const data = await footerApi.getFooter();
            if (data) {
                reset(data);
                if (data.logoUrl) {
                    setLogoPreview(getFullImageUrl(data.logoUrl));
                }
                if (data.aboutUs?.values) {
                    setAboutUsValues(data.aboutUs.values);
                }
                if (data.aboutUs?.imageUrl) {
                    setAboutImagePreview(getFullImageUrl(data.aboutUs.imageUrl));
                }
            }
        } catch (error) {
            // 404 is expected if no settings exist yet
            if (error instanceof Error && (
                error.message.includes('404') ||
                error.message.includes('Not Found') ||
                error.message.includes('settings not found')
            )) {
                // Just keep default values and don't log as error
                return;
            }
            console.error('Failed to load settings:', error);
        } finally {
            setIsLoading(false);
        }
    }, [reset]);

    useEffect(() => {
        loadSettings();
    }, [loadSettings]);

    const onSubmit = async (data: FooterDto) => {
        try {
            setIsSaving(true);
            if (data.aboutUs) {
                data.aboutUs.values = aboutUsValues;
            }

            // Use state files instead of DOM lookup
            await footerApi.createOrUpdateFooter(data, logoFile || undefined, aboutImageFile || undefined);

            queryClient.invalidateQueries({ queryKey: ['footer'] });
            toast.success('تم حفظ التغييرات بنجاح');
        } catch (error) {
            toast.error('فشل حفظ التغييرات');
            console.error(error);
        } finally {
            setIsSaving(false);
        }
    };

    const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setLogoFile(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setLogoPreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleAboutImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setAboutImageFile(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setAboutImagePreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const addValue = () => setAboutUsValues([...aboutUsValues, '']);
    const updateValue = (index: number, val: string) => {
        const newValues = [...aboutUsValues];
        newValues[index] = val;
        setAboutUsValues(newValues);
    };
    const removeValue = (index: number) => {
        const newValues = aboutUsValues.filter((_, i) => i !== index);
        setAboutUsValues(newValues);
    };

    if (isLoading) {
        return (
            <div className="flex h-96 items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        );
    }

    return (
        <div className="w-[95%] mx-auto py-6">
            <Card className="shadow-sm border-border/50">
                <CardHeader className="pb-4 border-b">
                    <div className="flex items-center gap-2">
                        <div className="p-2 bg-primary/10 rounded-lg">
                            <LayoutTemplate className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                            <CardTitle className="text-xl">إعدادات الفوتر</CardTitle>
                            <CardDescription className="mt-1">
                                قم بتعديل محتوى تذييل الصفحة أدناه. سيتم تحديث التغييرات في الوقت الفعلي.
                            </CardDescription>
                        </div>
                    </div>
                </CardHeader>

                <CardContent className="p-6">
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                        <Tabs defaultValue="basic" className="w-full">
                            <TabsList className="grid w-full grid-cols-4 lg:grid-cols-8 bg-muted/50 p-1 h-auto" dir="rtl">
                                <TabsTrigger value="basic" className="gap-2 data-[state=active]:bg-background data-[state=active]:shadow-sm">
                                    <LayoutTemplate className="w-4 h-4" />
                                    <span>عام</span>
                                </TabsTrigger>
                                <TabsTrigger value="company" className="gap-2 data-[state=active]:bg-background data-[state=active]:shadow-sm">
                                    <Building2 className="w-4 h-4" />
                                    <span>الشركة</span>
                                </TabsTrigger>
                                <TabsTrigger value="support" className="gap-2 data-[state=active]:bg-background data-[state=active]:shadow-sm">
                                    <LifeBuoy className="w-4 h-4" />
                                    <span>الدعم</span>
                                </TabsTrigger>
                                <TabsTrigger value="contact" className="gap-2 data-[state=active]:bg-background data-[state=active]:shadow-sm">
                                    <Phone className="w-4 h-4" />
                                    <span>تواصل معنا</span>
                                </TabsTrigger>
                                <TabsTrigger value="about" className="gap-2 data-[state=active]:bg-background data-[state=active]:shadow-sm">
                                    <Info className="w-4 h-4" />
                                    <span className="hidden sm:inline">من نحن</span>
                                </TabsTrigger>
                                <TabsTrigger value="privacy" className="gap-2 data-[state=active]:bg-background data-[state=active]:shadow-sm">
                                    <ShieldCheck className="w-4 h-4" />
                                    <span className="hidden sm:inline">الخصوصية</span>
                                </TabsTrigger>
                                <TabsTrigger value="terms" className="gap-2 data-[state=active]:bg-background data-[state=active]:shadow-sm">
                                    <FileText className="w-4 h-4" />
                                    <span className="hidden sm:inline">الشروط</span>
                                </TabsTrigger>
                                <TabsTrigger value="returns" className="gap-2 data-[state=active]:bg-background data-[state=active]:shadow-sm">
                                    <Undo2 className="w-4 h-4" />
                                    <span className="hidden sm:inline">الإرجاع</span>
                                </TabsTrigger>
                            </TabsList>

                            {/* Basic Tab */}
                            <TabsContent value="basic" className="mt-6 space-y-6 animate-in fade-in-50">
                                <div className="grid gap-6">
                                    <div className="flex flex-col sm:flex-row gap-6 items-start">
                                        <div className="space-y-3">
                                            <Label>الشعار</Label>
                                            <div className="relative w-32 h-32 border-2 border-dashed rounded-xl flex items-center justify-center overflow-hidden bg-muted/30 hover:bg-muted/50 transition-colors cursor-pointer group">
                                                {logoPreview ? (
                                                    <img src={logoPreview} alt="Logo" className="w-full h-full object-contain p-2" />
                                                ) : (
                                                    <div className="text-center p-2 text-muted-foreground/60 group-hover:text-primary transition-colors">
                                                        <Upload className="w-8 h-8 mx-auto mb-2" />
                                                        <span className="text-xs font-medium">رفع شعار</span>
                                                    </div>
                                                )}
                                                <input
                                                    id="logo-upload"
                                                    type="file"
                                                    accept="image/*"
                                                    className="absolute inset-0 opacity-0 cursor-pointer"
                                                    onChange={handleLogoChange}
                                                />
                                            </div>
                                        </div>

                                        <div className="flex-1 space-y-4 w-full">
                                            <div className="space-y-2">
                                                <Label>اسم الشركة</Label>
                                                <Input {...register('companyName', { required: 'اسم الشركة مطلوب' })} placeholder="TopHome" className="h-10" />
                                                {errors.companyName && <p className="text-sm text-destructive">{errors.companyName.message}</p>}
                                            </div>

                                            <div className="space-y-2">
                                                <Label>وصف مختصر</Label>
                                                <Textarea
                                                    {...register('description')}
                                                    placeholder="وصف قصير يظهر في الفوتر..."
                                                    className="resize-none min-h-[100px]"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </TabsContent>

                            {/* Company Links Tab */}
                            <TabsContent value="company" className="mt-6 animate-in fade-in-50">
                                <div className="space-y-4">
                                    <div className="flex flex-row-reverse items-center justify-between">
                                        <div>
                                            <h3 className="text-lg font-medium">روابط الشركة</h3>
                                            <p className="text-sm text-muted-foreground">قم بإدارة الروابط التي تظهر تحت قسم الشركة</p>
                                        </div>
                                        <Button type="button" variant="outline" size="sm" onClick={() => appendCompanyLink({ title: '', url: '', order: 0 })}>
                                            <Plus className="h-4 w-4 me-2" /> إضافة رابط
                                        </Button>
                                    </div>

                                    <div className="space-y-3">
                                        {companyLinkFields.map((field, index) => (
                                            <div key={field.id} className="group bg-card border rounded-lg p-3 hover:shadow-sm transition-all duration-200">
                                                <div className="flex flex-row-reverse gap-3 items-center justify-between mb-2">
                                                    <Label className="text-sm font-medium">رابط #{index + 1}</Label>
                                                    <Button type="button" variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10" onClick={() => removeCompanyLink(index)}>
                                                        <Trash2 className="h-4 w-4" />
                                                    </Button>
                                                </div>
                                                <div className="grid gap-3 sm:grid-cols-2">
                                                    <div className="space-y-1">
                                                        <Label className="text-xs text-muted-foreground">العنوان</Label>
                                                        <Input {...register(`companyLinks.${index}.title` as const)} placeholder="مثال: من نحن" className="h-9" />
                                                    </div>
                                                    <div className="space-y-1">
                                                        <Label className="text-xs text-muted-foreground">الرابط</Label>
                                                        <Input {...register(`companyLinks.${index}.url` as const)} placeholder="/about" className="h-9 font-mono text-xs" dir="ltr" />
                                                    </div>
                                                    <div className="space-y-1">
                                                        <Label className="text-xs text-muted-foreground">الترتيب</Label>
                                                        <Input type="number" {...register(`companyLinks.${index}.order` as const)} className="h-9" />
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                        {companyLinkFields.length === 0 && (
                                            <div className="text-center py-8 border-2 border-dashed rounded-lg bg-muted/10">
                                                <div className="w-12 h-12 rounded-full bg-muted/50 flex items-center justify-center mx-auto mb-3">
                                                    <Building2 className="w-6 h-6 text-muted-foreground" />
                                                </div>
                                                <p className="text-sm text-muted-foreground">لا توجد روابط مضافة بعد</p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </TabsContent>

                            {/* Support Links Tab */}
                            <TabsContent value="support" className="mt-6 animate-in fade-in-50">
                                <div className="space-y-4">
                                    <div className="flex flex-row-reverse items-center justify-between">
                                        <div>
                                            <h3 className="text-lg font-medium">روابط الدعم</h3>
                                            <p className="text-sm text-muted-foreground">قم بإدارة الروابط التي تظهر تحت قسم الدعم</p>
                                        </div>
                                        <Button type="button" variant="outline" size="sm" onClick={() => appendSupportLink({ title: '', url: '', order: 0 })}>
                                            <Plus className="h-4 w-4 me-2" /> إضافة رابط
                                        </Button>
                                    </div>

                                    <div className="space-y-3">
                                        {supportLinkFields.map((field, index) => (
                                            <div key={field.id} className="group bg-card border rounded-lg p-3 hover:shadow-sm transition-all duration-200">
                                                <div className="flex flex-row-reverse gap-3 items-center justify-between mb-2">
                                                    <Label className="text-sm font-medium">رابط #{index + 1}</Label>
                                                    <Button type="button" variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10" onClick={() => removeSupportLink(index)}>
                                                        <Trash2 className="h-4 w-4" />
                                                    </Button>
                                                </div>
                                                <div className="grid gap-3 sm:grid-cols-2">
                                                    <div className="space-y-1">
                                                        <Label className="text-xs text-muted-foreground">العنوان</Label>
                                                        <Input {...register(`supportLinks.${index}.title` as const)} placeholder="مثال: سياسة الخصوصية" className="h-9" />
                                                    </div>
                                                    <div className="space-y-1">
                                                        <Label className="text-xs text-muted-foreground">الرابط</Label>
                                                        <Input {...register(`supportLinks.${index}.url` as const)} placeholder="/privacy" className="h-9 font-mono text-xs" dir="ltr" />
                                                    </div>
                                                    <div className="space-y-1">
                                                        <Label className="text-xs text-muted-foreground">الترتيب</Label>
                                                        <Input type="number" {...register(`supportLinks.${index}.order` as const)} className="h-9" />
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                        {supportLinkFields.length === 0 && (
                                            <div className="text-center py-8 border-2 border-dashed rounded-lg bg-muted/10">
                                                <div className="w-12 h-12 rounded-full bg-muted/50 flex items-center justify-center mx-auto mb-3">
                                                    <LifeBuoy className="w-6 h-6 text-muted-foreground" />
                                                </div>
                                                <p className="text-sm text-muted-foreground">لا توجد روابط مضافة بعد</p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </TabsContent>

                            {/* Contact Tab */}
                            <TabsContent value="contact" className="mt-6 space-y-6 animate-in fade-in-50 px-1">
                                {/* Phones & Emails */}
                                <div className="space-y-4 border-b pb-4">
                                    <h3 className="font-medium flex items-center gap-2">
                                        <Phone className="w-4 h-4" />
                                        الهاتف والبريد
                                    </h3>
                                    <div className="grid gap-4 md:grid-cols-2">
                                        <div className="space-y-2">
                                            <Label>رقم الهاتف الرئيسي</Label>
                                            <Input {...register('contact.phone')} placeholder="+20 123 456 7890" dir="ltr" className="text-left" />
                                        </div>
                                        <div className="space-y-2">
                                            <Label>رقم الهاتف الثانوي</Label>
                                            <Input {...register('contact.secondaryPhone')} placeholder="+20 109 202 3495" dir="ltr" className="text-left" />
                                        </div>
                                        <div className="space-y-2">
                                            <Label>البريد الإلكتروني الرئيسي</Label>
                                            <Input {...register('contact.email')} type="email" placeholder="info@tophome.com" dir="ltr" className="text-left" />
                                        </div>
                                        <div className="space-y-2">
                                            <Label>البريد الإلكتروني الثانوي</Label>
                                            <Input {...register('contact.secondaryEmail')} type="email" placeholder="support@tophome.com" dir="ltr" className="text-left" />
                                        </div>
                                    </div>
                                </div>

                                {/* Address */}
                                <div className="space-y-4 border-b pb-4">
                                    <h3 className="font-medium flex items-center gap-2">
                                        <MapPin className="w-4 h-4" />
                                        العنوان
                                    </h3>
                                    <div className="space-y-2">
                                        <Label>العنوان التفصيلي</Label>
                                        <Input {...register('contact.address')} placeholder="شارع محمد علي، القاهرة، مصر" />
                                    </div>
                                    <div className="grid gap-4 md:grid-cols-2">
                                        <div className="space-y-2">
                                            <Label>المدينة</Label>
                                            <Input {...register('contact.city')} placeholder="القاهرة" />
                                        </div>
                                        <div className="space-y-2">
                                            <Label>الدولة</Label>
                                            <Input {...register('contact.country')} placeholder="مصر" />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <Label>رابط الموقع (Google Maps)</Label>
                                        <Input {...register('contact.locationUrl')} placeholder="https://maps.google.com/..." dir="ltr" className="text-left font-mono text-sm" />
                                    </div>
                                </div>

                                {/* WhatsApp */}
                                <div className="space-y-4 border-b pb-4">
                                    <h3 className="font-medium flex items-center gap-2">
                                        <MessageCircle className="w-4 h-4" />
                                        واتساب
                                    </h3>
                                    <div className="space-y-2">
                                        <Label>رقم الواتساب</Label>
                                        <Input {...register('contact.whatsAppNumber')} placeholder="01092023495" dir="ltr" className="text-left" />
                                    </div>
                                </div>

                                {/* Working Hours */}
                                <div className="space-y-4">
                                    <h3 className="font-medium flex items-center gap-2">
                                        <Clock className="w-4 h-4" />
                                        ساعات العمل
                                    </h3>
                                    <div className="grid gap-4 md:grid-cols-2">
                                        <div className="space-y-2">
                                            <Label>أيام الأسبوع (السبت - الخميس)</Label>
                                            <Input {...register('contact.workingHoursWeekdays')} placeholder="10 ص - 10 م" />
                                        </div>
                                        <div className="space-y-2">
                                            <Label>الجمعة</Label>
                                            <Input {...register('contact.workingHoursFriday')} placeholder="2 م - 10 م" />
                                        </div>
                                    </div>
                                </div>
                            </TabsContent>

                            {/* About Tab */}
                            <TabsContent value="about" className="mt-6 space-y-6 animate-in fade-in-50">
                                <div className="grid gap-6">
                                    <div className="space-y-3">
                                        <Label>صورة قسم من نحن</Label>
                                        <div className="relative w-full h-48 border-2 border-dashed rounded-xl flex items-center justify-center overflow-hidden bg-muted/30 hover:bg-muted/50 transition-colors cursor-pointer group">
                                            {aboutImagePreview ? (
                                                <img src={aboutImagePreview} alt="About Us" className="w-full h-full object-contain p-2" />
                                            ) : (
                                                <div className="text-center p-2 text-muted-foreground/60 group-hover:text-primary transition-colors">
                                                    <Upload className="w-8 h-8 mx-auto mb-2" />
                                                    <span className="text-xs font-medium">رفع صورة</span>
                                                </div>
                                            )}
                                            <input
                                                id="about-image-upload"
                                                type="file"
                                                accept="image/*"
                                                className="absolute inset-0 opacity-0 cursor-pointer"
                                                onChange={handleAboutImageChange}
                                            />
                                        </div>
                                    </div>
                                    <div className="grid gap-4 md:grid-cols-2">
                                        <div className="space-y-2">
                                            <Label>العنوان</Label>
                                            <Input {...register('aboutUs.title')} placeholder="من نحن" />
                                        </div>
                                        <div className="space-y-2">
                                            <Label>الوصف</Label>
                                            <Input {...register('aboutUs.description')} placeholder="نبذة مختصرة..." />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <Label>الرؤية (Vision)</Label>
                                        <Textarea {...register('aboutUs.vision')} placeholder="رؤيتنا هي..." className="min-h-[80px]" />
                                    </div>

                                    <div className="space-y-2">
                                        <Label>الرسالة (Mission)</Label>
                                        <Textarea {...register('aboutUs.mission')} placeholder="رسالتنا هي..." className="min-h-[80px]" />
                                    </div>

                                    <div className="space-y-3 pt-2">
                                        <div className="flex items-center justify-between">
                                            <Label>القيم (Values)</Label>
                                            <Button type="button" variant="outline" size="sm" onClick={addValue}>
                                                <Plus className="h-3 w-3 me-1" /> إضافة قيمة
                                            </Button>
                                        </div>
                                        <div className="grid gap-3 grid-cols-1 md:grid-cols-2">
                                            {aboutUsValues.map((val, index) => (
                                                <div key={index} className="flex gap-2">
                                                    <Input
                                                        value={val}
                                                        onChange={(e) => updateValue(index, e.target.value)}
                                                        placeholder={`قيمة ${index + 1}`}
                                                    />
                                                    <Button type="button" variant="ghost" size="icon" className="shrink-0 text-muted-foreground hover:text-destructive" onClick={() => removeValue(index)}>
                                                        <Trash2 className="h-4 w-4" />
                                                    </Button>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </TabsContent>

                            {/* Policies Tabs */}
                            <TabsContent value="privacy" className="mt-6">
                                <PolicyEditor control={control} register={register} name="privacyPolicy" />
                            </TabsContent>

                            <TabsContent value="terms" className="mt-6">
                                <PolicyEditor control={control} register={register} name="termsOfService" />
                            </TabsContent>

                            <TabsContent value="returns" className="mt-6">
                                <PolicyEditor control={control} register={register} name="returnsPolicy" />
                            </TabsContent>

                            <div className="flex flex-col sm:flex-row items-center justify-end gap-3 pt-6 border-t mt-6">
                                <Button type="button" variant="outline" onClick={() => loadSettings()} disabled={isLoading || isSaving} className="w-full sm:w-auto">
                                    <RefreshCw className={`w-4 h-4 me-2 ${isLoading ? 'animate-spin' : ''}`} />
                                    إعادة تعيين النموذج
                                </Button>
                                <Button type="submit" disabled={isSaving} className="gradient-primary min-w-[140px] w-full sm:w-auto">
                                    {isSaving ? (
                                        <Loader2 className="me-2 h-4 w-4 animate-spin" />
                                    ) : (
                                        <Save className="me-2 h-4 w-4" />
                                    )}
                                    حفظ التغييرات
                                </Button>
                            </div>
                        </Tabs>
                    </form>
                </CardContent>
            </Card>
        </div >
    );
}
