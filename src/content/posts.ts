import type { Locale } from "@/i18n/config";

/**
 * Blog content.
 *
 * Written to answer the questions people actually type — and increasingly
 * ask an assistant — about paying at the table. Each post leads with a direct
 * answer in `summary`, because that is the sentence an answer engine quotes.
 *
 * Every post exists in both languages. The Arabic is written rather than
 * translated line by line: an assistant answering a question in Arabic will
 * quote the Arabic summary, so it has to read as though it were drafted that
 * way.
 *
 * Content lives in TypeScript rather than a CMS so the site stays a single
 * static build with nothing to administer. Move it when someone non-technical
 * needs to publish without a deploy.
 */

export type PostSection = {
  heading: string;
  paragraphs: readonly string[];
};

export type PostContent = {
  title: string;
  /** Meta description, and the answer an assistant is most likely to lift. */
  summary: string;
  sections: readonly PostSection[];
};

export type Post = {
  slug: string;
  publishedAt: string;
  readingMinutes: number;
  content: Record<Locale, PostContent>;
};

export const posts: readonly Post[] = [
  {
    slug: "what-is-pay-at-table",
    publishedAt: "2026-12-20",
    readingMinutes: 5,
    content: {
      en: {
        title: "What is pay-at-table, and how does it actually work?",
        summary:
          "Pay-at-table lets restaurant guests settle their bill from their own phone by scanning a QR code on the table, instead of waiting for a card machine to be brought over. The code identifies the table, the bill appears on the phone, and the guest pays, splits or tips without staff involvement.",
        sections: [
          {
            heading: "The short version",
            paragraphs: [
              "Pay-at-table is a way for diners to pay their restaurant bill from their own phone while still sitting at the table. A QR code on the table opens a web page showing the current bill. The guest pays the whole amount, splits it with the people they are with, adds a tip if they want to, and leaves.",
              "No app is installed and no account is created. The page opens in whatever browser the phone already has.",
            ],
          },
          {
            heading: "What the QR code actually contains",
            paragraphs: [
              "A common misunderstanding is that the QR code holds the bill. It does not. A QR code is a printed link, and it cannot change once it is printed.",
              "What it holds is an address that identifies one specific table, something like sofra.jo/t/ab12cd. When that link is opened, the server looks up which restaurant, which branch and which table it belongs to, then fetches whatever is currently open on that table.",
              "This is why each table needs its own code. Table 6's code and table 7's code are different links pointing at different tables.",
            ],
          },
          {
            heading: "Where the bill comes from",
            paragraphs: [
              "The bill originates wherever the restaurant already records orders. In most restaurants that is a point-of-sale system, the till the waiter uses. When the waiter rings in a starter, the POS adds it to that table's open check.",
              "The pay-at-table service reads that open check and shows it on the guest's phone. As the waiter adds more items, the total on the phone follows.",
              "Smaller venues without a connected POS can work the other way round: a member of staff enters the amount owed on a simple screen, and the guest's page shows it. Less automatic, but it works with any restaurant on day one.",
            ],
          },
          {
            heading: "How splitting avoids double payment",
            paragraphs: [
              "Splitting is the feature guests notice most, and the one with the most engineering behind it. Four people at one table can open the bill on four phones at the same moment.",
              "To stop two of them paying the same money, each share is reserved the moment it is claimed. The amount still available is the total, minus what has been paid, minus what others are currently holding. If someone abandons their payment, their reservation expires and the money returns to the pool.",
            ],
          },
          {
            heading: "Why restaurants adopt it",
            paragraphs: [
              "The business case is table turnover. The gap between a guest deciding to leave and actually leaving is often ten minutes: catching a waiter's eye, waiting for the bill, waiting again for the card machine, splitting it awkwardly. Pay-at-table reduces that to under a minute.",
              "On a full evening, that difference is additional covers on the same tables. It also removes a job that floor staff dislike, which is its own argument.",
            ],
          },
        ],
      },
      ar: {
        title: "ما هو الدفع على الطاولة، وكيف يعمل فعلاً؟",
        summary:
          "الدفع على الطاولة يتيح لضيوف المطعم تسديد فاتورتهم من هواتفهم بمسح رمز QR موجود على الطاولة، بدلاً من انتظار إحضار جهاز الدفع. الرمز يحدّد الطاولة، فتظهر الفاتورة على الهاتف، ويدفع الضيف أو يقسّم أو يضيف إكرامية دون تدخّل من الطاقم.",
        sections: [
          {
            heading: "باختصار",
            paragraphs: [
              "الدفع على الطاولة طريقة تمكّن الضيوف من دفع فاتورة المطعم من هواتفهم وهم جالسون على الطاولة. رمز QR على الطاولة يفتح صفحة ويب تعرض الفاتورة الحالية. يدفع الضيف المبلغ كاملاً، أو يقسّمه مع من معه، أو يضيف إكرامية إن أراد، ثم يغادر.",
              "لا تطبيق يُثبَّت ولا حساب يُنشأ. تُفتح الصفحة في المتصفّح الموجود أصلاً على الهاتف.",
            ],
          },
          {
            heading: "ماذا يحتوي رمز QR فعلاً",
            paragraphs: [
              "من الالتباسات الشائعة الاعتقاد بأن رمز QR يحتوي الفاتورة. وهذا غير صحيح. رمز QR رابط مطبوع، ولا يمكن أن يتغيّر بعد طباعته.",
              "ما يحتويه هو عنوان يحدّد طاولة بعينها، من نحو sofra.jo/t/ab12cd. وعند فتح الرابط يبحث الخادم عن المطعم والفرع والطاولة التي يخصّها، ثم يجلب ما هو مفتوح على تلك الطاولة في تلك اللحظة.",
              "ولهذا تحتاج كل طاولة إلى رمزها الخاص. رمز الطاولة ٦ ورمز الطاولة ٧ رابطان مختلفان يشيران إلى طاولتين مختلفتين.",
            ],
          },
          {
            heading: "من أين تأتي الفاتورة",
            paragraphs: [
              "تأتي الفاتورة من حيث يسجّل المطعم طلباته أصلاً. وفي معظم المطاعم هذا هو نظام نقاط البيع، أي الكاشير الذي يستخدمه النادل. فحين يُدخل النادل مقبّلات، يضيفها النظام إلى الفاتورة المفتوحة لتلك الطاولة.",
              "تقرأ خدمة الدفع على الطاولة تلك الفاتورة المفتوحة وتعرضها على هاتف الضيف. وكلما أضاف النادل أصنافاً، تبعه المجموع على الهاتف.",
              "أما الأماكن الأصغر التي لا يتصل نظامها، فيمكن أن تعمل بالعكس: يُدخل أحد الموظفين المبلغ المستحق على شاشة بسيطة، فتعرضه صفحة الضيف. أقل آليةً، لكنه يعمل مع أي مطعم من اليوم الأول.",
            ],
          },
          {
            heading: "كيف يتفادى التقسيم الدفع المزدوج",
            paragraphs: [
              "التقسيم هو الميزة التي يلاحظها الضيوف أكثر من غيرها، وهي الأكثر هندسةً خلف الكواليس. فأربعة أشخاص على طاولة واحدة قد يفتحون الفاتورة على أربعة هواتف في اللحظة نفسها.",
              "ولمنع دفع اثنين منهم للمبلغ ذاته، تُحجَز كل حصّة لحظة اختيارها. فالمبلغ المتاح هو المجموع، ناقص ما دُفع، ناقص ما يحجزه الآخرون الآن. وإن تخلّى أحدهم عن الدفع، انتهت صلاحية حجزه وعاد المبلغ إلى المتاح.",
            ],
          },
          {
            heading: "لماذا تتبنّاه المطاعم",
            paragraphs: [
              "المبرّر التجاري هو دوران الطاولات. فالفارق بين قرار الضيف بالمغادرة ومغادرته فعلاً يبلغ عشر دقائق غالباً: لفت انتباه النادل، وانتظار الفاتورة، ثم انتظار جهاز الدفع، ثم تقسيمها بشكل محرج. والدفع على الطاولة يختصر ذلك إلى أقل من دقيقة.",
              "في أمسية ممتلئة، يعني هذا الفارق ضيوفاً إضافيين على الطاولات نفسها. كما أنه يزيل مهمّة لا يحبّها طاقم الصالة، وهذه حجّة قائمة بذاتها.",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "qr-code-payments-for-restaurants-in-jordan",
    publishedAt: "2026-12-22",
    readingMinutes: 6,
    content: {
      en: {
        title: "QR code payments for restaurants in Jordan: what to know",
        summary:
          "Restaurants in Jordan can accept QR code payments through card rails or through CliQ, the instant bank transfer system run by JoPACC. CliQ settles directly into the restaurant's bank account and is substantially cheaper than card processing, while cards remain more familiar to guests and to visitors.",
        sections: [
          {
            heading: "Two different rails, both using a QR code",
            paragraphs: [
              "The phrase 'QR payment' covers two quite different things in Jordan, and it is worth keeping them apart.",
              "The first is a QR code that identifies a table and opens a payment page, where the guest then pays by card or wallet. The code is just a link; the money moves over the card network.",
              "The second is CliQ, Jordan's instant payment system, operated by the Jordan Payments and Clearing Company. Here the guest scans with their banking app and money moves bank to bank, arriving in the restaurant's account immediately.",
            ],
          },
          {
            heading: "What each one costs",
            paragraphs: [
              "Card processing in Jordan typically costs a restaurant somewhere in the region of two to three and a half percent, depending on the acquirer and the card. CliQ is reported to be dramatically cheaper, often a fraction of a percent or a small flat fee.",
              "Those figures move, and JoPACC does not publish merchant pricing, so the only number worth planning around is the one your own bank quotes you in writing. Ask your relationship manager for the CliQ business tariff and the card merchant rate on the same page.",
            ],
          },
          {
            heading: "The rule that catches people out",
            paragraphs: [
              "Jordanian regulation places limits on merchant fees for locally issued cards, and surcharging — adding the processing fee to the guest's bill — is not permitted.",
              "In practice this means a restaurant cannot pass a payment fee to the diner as a separate line. Any cost has to be absorbed or built into menu prices. It also means a pay-at-table provider in Jordan cannot sustainably charge a percentage on top of the card rate, which is why subscription pricing is the more realistic model here.",
            ],
          },
          {
            heading: "A note on international providers",
            paragraphs: [
              "Stripe does not currently onboard merchants registered in Jordan. Guides suggesting a US company as a workaround exist, but routing a Jordanian restaurant's revenue through a foreign entity creates tax and regulatory exposure that is rarely worth it.",
              "For a business operating in Jordan, the realistic path is a locally licensed payment service provider or a bank acquiring relationship, with CliQ alongside it.",
            ],
          },
          {
            heading: "Practical first steps",
            paragraphs: [
              "Ask your bank for both tariffs in writing. Confirm whether your business needs its own licence or can operate under a licensed partner. Check what your existing POS can export, because that determines how automatic the bill handover can be.",
              "None of this is software work, and all of it takes longer than the software. Start it before you build.",
            ],
          },
        ],
      },
      ar: {
        title: "مدفوعات رمز QR لمطاعم الأردن: ما ينبغي معرفته",
        summary:
          "تستطيع المطاعم في الأردن قبول مدفوعات رمز QR عبر شبكات البطاقات أو عبر «كليك»، نظام التحويل البنكي الفوري الذي تشغّله شركة المدفوعات والتقاص الأردنية (جوباك). تصل أموال كليك مباشرة إلى حساب المطعم البنكي وتكلفته أقل بكثير من معالجة البطاقات، فيما تبقى البطاقات أكثر ألفةً للضيوف وللزوّار.",
        sections: [
          {
            heading: "شبكتان مختلفتان، وكلتاهما برمز QR",
            paragraphs: [
              "عبارة «الدفع برمز QR» تغطّي أمرين مختلفين تماماً في الأردن، ومن المفيد التفريق بينهما.",
              "الأول رمز QR يحدّد طاولة ويفتح صفحة دفع، يدفع فيها الضيف ببطاقة أو محفظة. الرمز هنا مجرّد رابط، والمال يتحرّك عبر شبكة البطاقات.",
              "والثاني هو «كليك»، نظام الدفع الفوري في الأردن الذي تشغّله شركة المدفوعات والتقاص الأردنية. هنا يمسح الضيف بتطبيق بنكه، فينتقل المال من بنك إلى بنك ويصل إلى حساب المطعم فوراً.",
            ],
          },
          {
            heading: "كم يكلّف كل منهما",
            paragraphs: [
              "معالجة البطاقات في الأردن تكلّف المطعم عادةً ما بين اثنين وثلاثة ونصف بالمئة تقريباً، بحسب الجهة المستحوذة ونوع البطاقة. أما كليك فيُذكر أنه أرخص بفارق كبير، وغالباً بكسر من الواحد بالمئة أو رسم ثابت صغير.",
              "وهذه الأرقام تتغيّر، وجوباك لا تنشر أسعار التجّار، فالرقم الوحيد الجدير بالتخطيط عليه هو ما يعرضه بنككم عليكم كتابةً. اطلبوا من مدير علاقتكم تعرفة كليك للأعمال ونسبة البطاقات في الصفحة نفسها.",
            ],
          },
          {
            heading: "القاعدة التي تفاجئ الكثيرين",
            paragraphs: [
              "تضع الأنظمة الأردنية حدوداً على رسوم التجّار للبطاقات الصادرة محلياً، ولا تسمح بتحميل الرسم على الضيف بإضافته إلى الفاتورة.",
              "وعملياً يعني هذا أن المطعم لا يستطيع تمرير رسم الدفع إلى الزبون كبند منفصل. فأي كلفة يجب أن تُستوعب أو تُدمج في أسعار القائمة. كما يعني أن مزوّد خدمة الدفع على الطاولة في الأردن لا يستطيع الاستمرار بأخذ نسبة فوق نسبة البطاقة، ولهذا يكون الاشتراك الشهري هو النموذج الأكثر واقعية هنا.",
            ],
          },
          {
            heading: "ملاحظة عن المزوّدين الدوليين",
            paragraphs: [
              "لا تقبل Stripe حالياً تسجيل التجّار المسجّلين في الأردن. وهناك أدلة تقترح تأسيس شركة أمريكية كحلّ التفافي، لكن تمرير إيرادات مطعم أردني عبر كيان أجنبي يخلق انكشافاً ضريبياً وتنظيمياً نادراً ما يستحق العناء.",
              "وللعمل داخل الأردن، المسار الواقعي هو مزوّد خدمات دفع مرخّص محلياً أو علاقة استحواذ مع بنك، ومعه كليك.",
            ],
          },
          {
            heading: "خطوات أولى عملية",
            paragraphs: [
              "اطلبوا من بنككم التعرفتين كتابةً. تأكّدوا إن كان نشاطكم يحتاج ترخيصاً خاصاً أم يمكنه العمل تحت شريك مرخّص. وافحصوا ما يستطيع نظام نقاط البيع لديكم تصديره، فهذا يحدّد مدى آلية تسليم الفاتورة.",
              "لا شيء من هذا عمل برمجي، وكلّه يستغرق وقتاً أطول من البرمجة. ابدؤوه قبل أن تبنوا.",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "how-to-split-a-restaurant-bill",
    publishedAt: "2026-12-23",
    readingMinutes: 4,
    content: {
      en: {
        title: "How to split a restaurant bill without the awkwardness",
        summary:
          "The three practical ways to split a restaurant bill are evenly by headcount, by what each person ordered, or by each person paying a chosen amount. Splitting on each guest's own phone removes the arithmetic and the need for anyone to be reimbursed later.",
        sections: [
          {
            heading: "Why it is awkward in the first place",
            paragraphs: [
              "Splitting a bill is rarely about the money. It is about who does the arithmetic in front of everyone, who ends up paying the rounding, and who has to chase three friends for a transfer the next day.",
              "The traditional fixes are all imperfect. One person pays and collects afterwards, which makes them a debt collector. The card machine goes round the table, which takes several minutes. Or everyone puts in cash and the total mysteriously falls short.",
            ],
          },
          {
            heading: "Split evenly",
            paragraphs: [
              "The simplest option: divide the total by the number of people. Fine when everyone ate roughly the same, and it needs no discussion.",
              "There is one detail worth getting right. A bill rarely divides into equal whole amounts. JOD 10.000 between three people is 3.333 each, which leaves a fils unaccounted for. A well-built system gives the remainder to one share rather than rounding every share up, because rounding up would collect more than the bill.",
            ],
          },
          {
            heading: "Split by item",
            paragraphs: [
              "Each person pays for what they ordered. Fairer when one person had a steak and another had soup, and the usual choice for larger groups where spending varied a lot.",
              "It requires an itemised bill on each phone, which in turn requires the restaurant's till to share the line items rather than just a total.",
            ],
          },
          {
            heading: "Pay any amount",
            paragraphs: [
              "The most flexible: each person enters what they want to contribute. Useful when one person is treating the others partially, or when the group has already agreed who covers what.",
              "The bill tracks what is left, so the last person pays whatever remains rather than anyone having to calculate it.",
            ],
          },
          {
            heading: "What makes it work in practice",
            paragraphs: [
              "Everyone paying at once, from their own phone, without passing anything around. The bill updates as each share is claimed, so nobody pays twice and nobody is left owing.",
              "Done well, nobody discusses it at all. The meal simply ends.",
            ],
          },
        ],
      },
      ar: {
        title: "كيف تقسّمون فاتورة المطعم دون إحراج",
        summary:
          "الطرق العملية الثلاث لتقسيم فاتورة المطعم هي: بالتساوي على عدد الأشخاص، أو بحسب ما طلبه كل شخص، أو بأن يدفع كل شخص مبلغاً يختاره. والتقسيم على هاتف كل ضيف يلغي الحساب اليدوي ويلغي حاجة أحدهم إلى استرداد المال لاحقاً.",
        sections: [
          {
            heading: "لماذا هو محرج أصلاً",
            paragraphs: [
              "تقسيم الفاتورة نادراً ما يكون عن المال. إنه عمّن يحسب أمام الجميع، وعمّن يدفع فرق التقريب، وعمّن يلاحق ثلاثة أصدقاء لتحويل في اليوم التالي.",
              "والحلول التقليدية كلها ناقصة. أن يدفع شخص ثم يجمع من الباقين يحوّله إلى محصّل ديون. وأن يدور جهاز الدفع على الطاولة يستغرق دقائق. أو أن يضع الجميع نقداً فيأتي المجموع ناقصاً بشكل غامض.",
            ],
          },
          {
            heading: "التقسيم بالتساوي",
            paragraphs: [
              "أبسط الخيارات: قسمة المجموع على عدد الأشخاص. مناسب حين يأكل الجميع ما يتقارب، ولا يحتاج نقاشاً.",
              "وهناك تفصيل يستحق الضبط. فالفاتورة نادراً ما تنقسم إلى مبالغ متساوية تماماً. عشرة دنانير على ثلاثة أشخاص تساوي ٣٫٣٣٣ لكل واحد، ويبقى فلس بلا صاحب. والنظام المبني جيداً يضيف الباقي إلى حصّة واحدة بدل تقريب كل حصّة إلى الأعلى، لأن التقريب للأعلى يجمع أكثر من قيمة الفاتورة.",
            ],
          },
          {
            heading: "التقسيم حسب الأصناف",
            paragraphs: [
              "يدفع كل شخص ثمن ما طلبه. أعدل حين يأكل أحدهم ستيك ويأكل آخر شوربة، وهو الخيار المعتاد للمجموعات الكبيرة التي يتفاوت إنفاقها كثيراً.",
              "ويتطلّب فاتورة مفصّلة بالأصناف على كل هاتف، وهذا بدوره يتطلّب أن يشارك كاشير المطعم بنود الفاتورة لا المجموع وحده.",
            ],
          },
          {
            heading: "ادفعوا أي مبلغ",
            paragraphs: [
              "الأكثر مرونة: يُدخل كل شخص المبلغ الذي يريد المساهمة به. مفيد حين يعزم أحدهم على الباقين جزئياً، أو حين تكون المجموعة قد اتفقت مسبقاً على من يغطّي ماذا.",
              "وتتتبّع الفاتورة ما تبقّى، فيدفع آخر شخص ما بقي دون أن يحتاج أحد إلى حسابه.",
            ],
          },
          {
            heading: "ما الذي يجعله ينجح عملياً",
            paragraphs: [
              "أن يدفع الجميع في الوقت نفسه، كلٌّ من هاتفه، دون تمرير أي شيء. وتتحدّث الفاتورة مع كل حصّة تُحجَز، فلا يدفع أحد مرتين ولا يبقى أحد مديناً.",
              "وحين يُنفَّذ هذا جيداً، لا يناقشه أحد أصلاً. الوجبة تنتهي ببساطة.",
            ],
          },
        ],
      },
    },
  },
];

export function getPost(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug);
}

export function postContent(post: Post, locale: Locale): PostContent {
  return post.content[locale];
}
