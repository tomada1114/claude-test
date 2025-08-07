import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const FAQ: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: 'AI Assist Proはどのような業界に対応していますか？',
      answer: 'あらゆる業界に対応可能です。特にEコマース、SaaS、金融、医療、教育、製造業での実績が豊富です。業界固有の専門用語や業務フローに合わせてAIをカスタマイズできます。',
    },
    {
      question: '導入までにどのくらいの期間がかかりますか？',
      answer: 'スタンダードプランの場合、最短1週間で導入可能です。エンタープライズプランの場合、要件定義から本格運用まで約1-2ヶ月程度を想定しています。',
    },
    {
      question: '既存のシステムとの連携は可能ですか？',
      answer: 'はい。REST API、GraphQL、Webhookなど様々な方式で既存システムと連携できます。CRM、ヘルプデスク、チャットツールなど、200以上のサービスとの連携実績があります。',
    },
    {
      question: 'AIの学習はどのように行われますか？',
      answer: 'お客様固有のデータ（FAQ、マニュアル、過去の対話履歴など）を基に機械学習を行います。継続的な学習により、回答精度は運用と共に向上していきます。',
    },
    {
      question: 'セキュリティ対策はどうなっていますか？',
      answer: 'ISO 27001認証を取得しており、エンドツーエンドの暗号化、アクセス制御、ログ監視など、エンタープライズレベルのセキュリティを提供しています。オンプレミス対応も可能です。',
    },
    {
      question: 'サポート体制について教えてください',
      answer: '24時間365日のテクニカルサポートを提供しています。専任のカスタマーサクセスマネージャーが導入から運用まで一貫してサポートし、最適化提案も継続的に行います。',
    },
    {
      question: '料金体系について詳しく知りたいです',
      answer: '対話数ベースの従量課金制です。初期費用は無料で、14日間の無料トライアル付き。プランのアップグレードやダウングレードはいつでも可能です。詳細はお気軽にお問い合わせください。',
    },
    {
      question: 'AIが回答できない場合はどうなりますか？',
      answer: 'AIが適切な回答を生成できない場合、自動的に人間のオペレーターに引き継がれます。この際、それまでの対話履歴も含めて完全に引き継がれるため、お客様に同じことを再度説明していただく必要はありません。',
    },
  ];

  const toggleFAQ = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            よくある<span className="gradient-text">ご質問</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            お客様からよくいただくご質問にお答えします
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.05 }}
              className="mb-4"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-300 rounded-xl p-6 text-left flex items-center justify-between"
              >
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white pr-4">
                  {faq.question}
                </h3>
                <div className="flex-shrink-0">
                  {activeIndex === index ? (
                    <Minus className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  ) : (
                    <Plus className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  )}
                </div>
              </button>

              <AnimatePresence>
                {activeIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 pt-2">
                      <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            その他のご質問がございましたら、お気軽にお問い合わせください
          </p>
          <button className="btn-primary">
            お問い合わせ
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;