import { motion } from 'framer-motion'
import { Award, ShieldCheck, Heart, Sparkles } from 'lucide-react'

export default function HomeAbout() {
    return (
        <section className="py-24 bg-[#faf9f6] relative overflow-hidden">
            {/* Background patterns */}
            <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none" aria-hidden="true">
                <div className="absolute top-10 right-10 w-64 h-64 border-2 border-[#D4AF37] rounded-full" />
                <div className="absolute bottom-20 left-20 w-96 h-96 border-2 border-[#D4AF37] rounded-full" />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Image Side */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative"
                    >
                        <div className="relative rounded-[3rem] overflow-hidden shadow-2xl">
                            <img
                                src="https://tophome.eg/assets/main-hero.png"
                                alt="مصنع توب هوم للأثاث والموبيليا"
                                className="w-full h-full object-cover aspect-square"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                        </div>

                        {/* Stats Overlay */}
                        <div className="absolute -bottom-10 -right-10 bg-white p-8 rounded-3xl shadow-xl border border-gray-100 hidden md:block">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-[#D4AF37] rounded-2xl flex items-center justify-center text-white">
                                    <Award className="w-6 h-6" />
                                </div>
                                <div>
                                    <div className="text-2xl font-black text-[#1a1a1a]">15+</div>
                                    <div className="text-sm text-gray-500 font-bold">عاماً من الخبرة</div>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Text Side */}
                    <div className="text-right">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="inline-flex items-center gap-2 px-4 py-2 bg-[#D4AF37]/10 text-[#D4AF37] rounded-full text-xs font-bold mb-6"
                        >
                            <Sparkles className="w-4 h-4" />
                            <span>قصتنا وخبرتنا</span>
                        </motion.div>

                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-4xl md:text-5xl font-black text-[#1a1a1a] mb-8 leading-tight"
                        >
                            توب هوم للأثاث <br />
                            <span className="text-[#D4AF37]">التميز في عالم الموبيليا</span>
                        </motion.h2>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="space-y-6 text-gray-600 text-lg leading-relaxed font-medium"
                        >
                            <p>
                                تُعد شركة <strong>توب هوم للأثاث</strong> واحدة من المؤسسات الرائدة في تصميم وتصنيع الأثاث المنزلي الفاخر، حيث نجمع بين الحرفية اليدوية التقليدية والتقنيات الحديثة لنقدم لكم قطعاً فنية تضفي لمسة من الرقي على منازلكم. نحن نؤمن بأن الأثاث ليس مجرد قطع خشبية، بل هو روح المنزل وجزء لا يتجزأ من جودة حياتكم اليومية.
                            </p>
                            <p>
                                لماذا يختار عملاؤنا توب هوم؟ لأننا نستخدم أجود أنواع الأخشاب الطبيعية مثل خشب الزان والأرو، مع اهتمام فائق بأدق التفاصيل في التشطيب والمفروشات. مجموعتنا المتنوعة تشمل غرف النوم المريحة، غرف السفرة الأنيقة، صالونات تتميز بالفخامة، وأطقم انتريهات عصرية تناسب كافة الأذواق والمساحات.
                            </p>
                            <p>
                                فلسفتنا تعتمد على "الجودة التي تدوم"، لذا نقدم ضماناً حقيقياً على كافة منتجاتنا ضد عيوب الصناعة. نحن في توب هوم نسعى دائماً للابتكار وتقديم تصاميم حصرية تجعل منزلكم فريداً من نوعه، مع توفير خدمات توصيل وتركيب محترفة لضمان راحتكم التامة من لحظة الاختيار وحتى الاستخدام.
                            </p>
                        </motion.div>

                        <div className="grid grid-cols-2 gap-8 mt-12">
                            <div className="flex flex-col items-end">
                                <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center text-green-600 mb-4">
                                    <ShieldCheck className="w-5 h-5" />
                                </div>
                                <h4 className="text-lg font-bold text-[#1a1a1a] mb-2">جودة مضمونة</h4>
                                <p className="text-sm text-gray-500">نستخدم أفضل الخامات المقاومة للزمن</p>
                            </div>
                            <div className="flex flex-col items-end">
                                <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center text-red-600 mb-4">
                                    <Heart className="w-5 h-5" />
                                </div>
                                <h4 className="text-lg font-bold text-[#1a1a1a] mb-2">صُنع بحب</h4>
                                <p className="text-sm text-gray-500">كل قطعة تصمم بشغف لبيتكم السعيد</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
