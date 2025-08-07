import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  const testimonials = [
    {
      name: '田中 健太',
      position: 'CEO',
      company: '株式会社テクノサポート',
      content: 'AI Assist Proの導入により、カスタマーサポートの応答時間が90%短縮されました。お客様の満足度も大幅に向上し、売上にも直結しています。',
      rating: 5,
      avatar: '👨‍💼',
    },
    {
      name: '佐藤 美咲',
      position: 'マーケティング部長',
      company: 'グローバル商事株式会社',
      content: '24時間365日の対応が可能になり、海外のお客様からの問い合わせにも即座に対応できるようになりました。売上機会の損失がゼロになりました。',
      rating: 5,
      avatar: '👩‍💼',
    },
    {
      name: '鈴木 大輔',
      position: 'COO',
      company: 'イノベーション株式会社',
      content: 'AIの学習機能により、弊社の製品知識を完璧に理解し、人間のオペレーター以上に正確な回答をしてくれます。コスト削減効果も絶大です。',
      rating: 5,
      avatar: '👨‍💻',
    },
    {
      name: '高橋 里奈',
      position: 'カスタマーサクセス責任者',
      company: '株式会社デジタルソリューションズ',
      content: '導入前は問い合わせ対応に追われていましたが、今は戦略的な業務に集中できます。チーム全体の生産性が200%向上しました。',
      rating: 5,
      avatar: '👩‍💻',
    },
    {
      name: '山田 誠',
      position: 'IT部門長',
      company: '株式会社フューチャーテック',
      content: 'セキュリティ面でも安心して利用できます。エンタープライズレベルの機能と信頼性で、大規模な運用にも完璧に対応しています。',
      rating: 5,
      avatar: '👨‍🔧',
    },
    {
      name: '中村 愛子',
      position: 'プロダクトマネージャー',
      company: 'スマートビジネス株式会社',
      content: 'お客様からの評価が劇的に改善しました。AIの自然な対話により、お客様との関係性がより深くなり、リピート率も30%向上しています。',
      rating: 5,
      avatar: '👩‍🎨',
    },
  ];

  return (
    <section id="testimonials" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            <span className="gradient-text">お客様の声</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            全国500社以上の企業様にご愛用いただいています
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 dark:shadow-gray-900/50"
            >
              <div className="mb-4">
                <Quote className="w-8 h-8 text-blue-600 dark:text-blue-400 opacity-20" />
              </div>

              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>

              <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                {testimonial.content}
              </p>

              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white text-xl mr-4">
                  {testimonial.avatar}
                </div>
                <div>
                  <div className="font-semibold text-gray-900 dark:text-white">{testimonial.name}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    {testimonial.position}
                  </div>
                  <div className="text-sm text-blue-600 dark:text-blue-400 font-medium">
                    {testimonial.company}
                  </div>
                </div>
              </div>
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
          <div className="inline-flex items-center space-x-2 glass px-6 py-3 rounded-full dark:bg-gray-800/50 dark:border-gray-700">
            <Star className="w-6 h-6 text-yellow-400 fill-current" />
            <span className="text-xl font-bold text-gray-900 dark:text-white">4.9</span>
            <span className="text-gray-600 dark:text-gray-300">/5.0 平均評価 (1,200+ レビュー)</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;