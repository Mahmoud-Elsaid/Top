import { useFieldArray, Control, UseFormRegister } from 'react-hook-form';
import { FooterDto } from '@/dashboard/types/settings';
import { Input } from '@/dashboard/components/ui/input';
import { Label } from '@/dashboard/components/ui/label';
import { Textarea } from '@/dashboard/components/ui/textarea';
import { Button } from '@/dashboard/components/ui/button';
import { Plus, Trash2 } from 'lucide-react';

interface PolicyEditorProps {
    control: Control<FooterDto>;
    register: UseFormRegister<FooterDto>;
    name: "privacyPolicy" | "termsOfService" | "returnsPolicy";
}

export function PolicyEditor({ control, register, name }: PolicyEditorProps) {
    const { fields, append, remove } = useFieldArray({
        control,
        name: `${name}.sections` as any
    });

    return (
        <div className="space-y-6 animate-in fade-in-50">
            <div className="grid gap-4">
                <div className="space-y-2">
                    <Label>عنوان الصفحة</Label>
                    <Input {...register(`${name}.title`)} placeholder="مثال: سياسة الخصوصية" />
                </div>
                <div className="space-y-2">
                    <Label>محتوى المقدمة</Label>
                    <Textarea
                        {...register(`${name}.introduction`)}
                        placeholder="مقدمة قصيرة تظهر في بداية الصفحة..."
                        className="min-h-[80px]"
                    />
                </div>
            </div>

            <div className="space-y-4 pt-4 border-t">
                <div className="flex items-center justify-between">
                    <div>
                        <h3 className="text-lg font-medium">أقسام المحتوى</h3>
                        <p className="text-sm text-muted-foreground">قم بتقسيم السياسة إلى فقرات وعناوين فرعية</p>
                    </div>
                    <Button type="button" variant="outline" size="sm" onClick={() => append({ title: '', content: '' })}>
                        <Plus className="h-4 w-4 me-2" /> إضافة قسم
                    </Button>
                </div>

                <div className="space-y-4">
                    {fields.map((field, index) => (
                        <div key={field.id} className="group bg-card border rounded-lg p-4 hover:shadow-sm transition-all">
                            <div className="flex gap-3 items-center justify-between mb-3">
                                <Label className="text-sm font-medium">قسم #{index + 1}</Label>
                                <Button
                                    type="button"
                                    variant="ghost"
                                    size="icon"
                                    className="h-8 w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                                    onClick={() => remove(index)}
                                    title="حذف القسم"
                                >
                                    <Trash2 className="h-4 w-4" />
                                </Button>
                            </div>
                            <div className="space-y-4">
                                <div className="space-y-2">
                                    <Label className="text-xs text-muted-foreground">عنوان القسم</Label>
                                    <Input
                                        {...register(`${name}.sections.${index}.title` as const)}
                                        placeholder={`عنوان القسم ${index + 1}`}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label className="text-xs text-muted-foreground">نص المحتوى</Label>
                                    <Textarea
                                        {...register(`${name}.sections.${index}.content` as const)}
                                        placeholder="اكتب تفاصيل وشروط هذا القسم هنا..."
                                        className="min-h-[120px]"
                                    />
                                </div>
                            </div>
                        </div>
                    ))}
                    {fields.length === 0 && (
                        <div className="text-center py-10 border-2 border-dashed rounded-lg bg-muted/10">
                            <p className="text-sm text-muted-foreground mb-2">لا توجد أقسام مضافة بعد</p>
                            <Button type="button" variant="link" onClick={() => append({ title: '', content: '' })}>
                                إضافة أول قسم
                            </Button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
