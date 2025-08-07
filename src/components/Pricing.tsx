import React from 'react';
import { motion } from 'framer-motion';
import { Check, Star } from 'lucide-react';

const Pricing: React.FC = () => {
  const plans = [
    {
      name: 'スターター',
      price: '¥50,000',
      period: '/月',
      description: '小規模ビジネス向け',
      features: [
        '月間10,000対話まで',
        '基本的なAI応答',
        'メールサポート',
        '基本分析レポート',
        '1つのチャネル連携',
      ],
      popular: false,
    },
    {
      name: 'プロフェッショナル',
      price: '¥150,000',
      period: '/月',
      description: '成長企業に最適',
      features: [
        '月間50,000対話まで',
        '高度なAI応答',
        '優先サポート（24時間以内）',
        '詳細分析レポート',
        '5つのチャネル連携',
        'カスタマイズ可能なAI学習',
        'API連携',
      ],
      popular: true,
    },
    {
      name: 'エンタープライズ',
      price: 'お問い合わせ',
      period: '',
      description: '大企業向けカスタムプラン',
      features: [
        '無制限の対話数',
        '完全カスタマイズAI',
        '専任サポートチーム',
        'リアルタイム分析',
        '無制限のチャネル連携',
        'オンプレミス対応可',
        'SLA保証',
        '専用インフラ',
      ],
      popular: false,
    },
  ];

  return (
    <section id="pricing" className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            シンプルで透明性の高い<span className="gradient-text">料金プラン</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            ビジネスの規模に合わせて、最適なプランをお選びください
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`relative rounded-2xl p-8 ${
                plan.popular
                  ? 'bg-gradient-to-br from-blue-600 to-purple-600 text-white shadow-2xl scale-105'
                  : 'bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white shadow-lg dark:shadow-gray-900/50'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-yellow-400 text-gray-900 dark:bg-yellow-500 dark:text-gray-900 px-4 py-1 rounded-full text-sm font-semibold flex items-center">
                    <Star className="w-4 h-4 mr-1" />
                    人気プラン
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className={`text-sm ${plan.popular ? 'text-blue-100' : 'text-gray-600 dark:text-gray-300'}`}>
                  {plan.description}
                </p>
              </div>

              <div className="mb-6">
                <span className="text-4xl font-bold">{plan.price}</span>
                <span className={plan.popular ? 'text-blue-100' : 'text-gray-600 dark:text-gray-300'}>
                  {plan.period}
                </span>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start">
                    <Check className={`w-5 h-5 mr-3 flex-shrink-0 ${
                      plan.popular ? 'text-yellow-300' : 'text-green-500'
                    }`} />
                    <span className={`text-sm ${plan.popular ? 'text-white' : 'text-gray-700 dark:text-gray-300'}`}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-3 px-6 rounded-lg font-semibold transition-all duration-300 ${
                  plan.popular
                    ? 'bg-white text-blue-600 hover:bg-gray-100 dark:bg-gray-100 dark:text-blue-600 dark:hover:bg-gray-200'
                    : 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-lg dark:hover:shadow-blue-500/25'
                }`}
              >
                {plan.price === 'お問い合わせ' ? 'お問い合わせ' : '無料トライアル開始'}
              </button>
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
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            全プラン共通：14日間の無料トライアル付き
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            クレジットカード不要・いつでもキャンセル可能
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Pricing;