import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Globe, Shield, Clock, BarChart3, Users } from 'lucide-react';

const Features: React.FC = () => {
  const features = [
    {
      icon: Brain,
      title: '高度な自然言語処理',
      description: '最新のAI技術により、文脈を理解し、人間のような自然な会話を実現。複雑な質問にも的確に回答します。',
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
    },
    {
      icon: Globe,
      title: '多言語対応',
      description: '100以上の言語に対応。グローバルな顧客基盤を持つ企業様のニーズに完璧に応えます。',
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
    },
    {
      icon: Shield,
      title: 'エンタープライズセキュリティ',
      description: 'ISO 27001認証取得。最高レベルのセキュリティ基準で、お客様のデータを安全に保護します。',
      color: 'text-green-600',
      bgColor: 'bg-green-100',
    },
    {
      icon: Clock,
      title: '24時間365日稼働',
      description: '休みなく働き続けるAIアシスタント。深夜や休日でも、お客様を待たせません。',
      color: 'text-orange-600',
      bgColor: 'bg-orange-100',
    },
    {
      icon: BarChart3,
      title: '詳細な分析レポート',
      description: '対話データから洞察を抽出。顧客ニーズの傾向を把握し、ビジネス改善に活用できます。',
      color: 'text-pink-600',
      bgColor: 'bg-pink-100',
    },
    {
      icon: Users,
      title: 'シームレスな引き継ぎ',
      description: 'AIから人間のオペレーターへ、スムーズに対応を引き継ぎ。複雑な案件も安心です。',
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-100',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <section id="features" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            なぜ<span className="gradient-text">AI Assist Pro</span>が選ばれるのか
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            業界をリードする技術と実績で、お客様のビジネスを次のレベルへ
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 dark:shadow-gray-900/50"
              >
                <div className={`${feature.bgColor} dark:bg-gray-700 w-16 h-16 rounded-xl flex items-center justify-center mb-6`}>
                  <Icon className={`w-8 h-8 ${feature.color} dark:text-gray-300`} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center space-x-8 glass px-8 py-4 rounded-full dark:bg-gray-800/50 dark:border-gray-700">
            <div className="text-center">
              <div className="text-3xl font-bold gradient-text">500+</div>
              <div className="text-sm text-gray-600 dark:text-gray-300">導入企業</div>
            </div>
            <div className="w-px h-12 bg-gray-300 dark:bg-gray-600"></div>
            <div className="text-center">
              <div className="text-3xl font-bold gradient-text">10M+</div>
              <div className="text-sm text-gray-600 dark:text-gray-300">月間対話数</div>
            </div>
            <div className="w-px h-12 bg-gray-300 dark:bg-gray-600"></div>
            <div className="text-center">
              <div className="text-3xl font-bold gradient-text">50%</div>
              <div className="text-sm text-gray-600 dark:text-gray-300">コスト削減</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Features;