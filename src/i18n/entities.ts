import type {Locale} from '@/domain/demo-store';
/** Localized case-study fixture labels. Proper names, file names and version numbers remain intact. */
const names:Record<string,string>={
 'Northstar Brand Identity':'هوية نورثستار البصرية',
 'Atlas Website Redesign':'إعادة تصميم موقع أطلس',
 'Forma Campaign':'حملة فورما',
 'Meridian Design System':'نظام تصميم ميريديان',
 'Arc Brand Refresh':'تحديث علامة آرك',
 'Meridian UX Audit':'تقييم تجربة ميريديان',
 'Arc Campaign Launch':'إطلاق حملة آرك',
 'Northstar Microsite':'موقع نورثستار المصغر',
 'Brand Guidelines':'دليل العلامة التجارية',
 'Atlas Web UI':'واجهة موقع أطلس',
 'Forma Creative':'التصميم الإبداعي لفورما',
 'Northstar Logo Kit':'حزمة شعارات نورثستار',
 'Atlas Sitemap':'خريطة موقع أطلس',
 'Discovery & research':'البحث والاستكشاف',
 'Visual directions':'التوجهات البصرية',
 'Identity design':'تصميم الهوية',
 'Brand guidelines approval':'اعتماد دليل العلامة التجارية',
 'Final handoff':'التسليم النهائي',
 'Launch alignment':'تنسيق الإطلاق',
 'Website launch':'إطلاق الموقع',
 'Client kickoff':'اجتماع بدء العمل',
 'Integrate client feedback into guidelines':'إدراج ملاحظات العميل في الدليل',
 'Prepare final handoff package':'إعداد حزمة التسليم النهائي',
 'Revise website hero layouts':'تعديل واجهات الصفحة الرئيسية',
 'Confirm content handoff':'تأكيد استلام المحتوى',
 'Package campaign assets':'تجهيز ملفات الحملة',
 'Document button variants':'توثيق حالات الأزرار',
};
export function localizedEntity(english:string,locale:Locale):string{
 if(locale==='en')return english;
 if(names[english])return names[english];
 // Retain version numbers and compound file titles without altering stored records.
 for(const [source,target] of Object.entries(names).sort((a,b)=>b[0].length-a[0].length)){
  if(english.startsWith(source+' /'))return english.replace(source,target);
 }
 return english;
}
