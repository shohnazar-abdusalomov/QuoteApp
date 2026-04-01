import React from 'react';
import { Link } from 'react-router-dom';
import { useAppSelector } from '../hooks/useAppDispatch';
import { Quote, Sparkles, ArrowRight, Users, BookOpen, Zap } from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

const Home: React.FC = () => {
  const { isAuthenticated } = useAppSelector((state) => state.auth);

  const features = [
    {
      icon: BookOpen,
      title: 'Share Your Wisdom',
      description: 'Share inspiring quotes with the world and help others find motivation.',
    },
    {
      icon: Users,
      title: 'Community Driven',
      description: 'Join a community of quote enthusiasts and discover new perspectives.',
    },
    {
      icon: Zap,
      title: 'Fast & Modern',
      description: 'Built with modern technologies for the best user experience.',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 lg:py-32">
        {/* Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-secondary-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse delay-1000"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-50 border border-primary-100 rounded-full mb-8 animate-fade-in">
              <Sparkles className="w-4 h-4 text-primary-600" />
              <span className="text-sm font-medium text-primary-700">
                Discover inspiring quotes
              </span>
            </div>

            {/* Heading */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-secondary-900 mb-6 animate-slide-up">
              Share Words That{' '}
              <span className="text-gradient">Inspire</span>
            </h1>

            {/* Subheading */}
            <p className="text-xl md:text-2xl text-secondary-600 max-w-3xl mx-auto mb-10 animate-slide-up delay-100">
              Join our community to discover, share, and save quotes that motivate and inspire.
              Every word has the power to change someone's day.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up delay-200">
              {isAuthenticated ? (
                <Link to="/quotes">
                  <Button variant="primary" size="lg" rightIcon={<ArrowRight className="w-5 h-5" />}>
                    Browse Quotes
                  </Button>
                </Link>
              ) : (
                <>
                  <Link to="/register">
                    <Button variant="primary" size="lg" rightIcon={<ArrowRight className="w-5 h-5" />}>
                      Get Started Free
                    </Button>
                  </Link>
                  <Link to="/quotes">
                    <Button variant="secondary" size="lg">
                      Explore Quotes
                    </Button>
                  </Link>
                </>
              )}
            </div>

            {/* Stats */}
            <div className="flex items-center justify-center gap-8 mt-16 animate-fade-in delay-300">
              <div className="text-center">
                <div className="text-3xl font-bold text-secondary-900">10K+</div>
                <div className="text-sm text-secondary-600">Quotes</div>
              </div>
              <div className="w-px h-12 bg-secondary-200"></div>
              <div className="text-center">
                <div className="text-3xl font-bold text-secondary-900">5K+</div>
                <div className="text-sm text-secondary-600">Users</div>
              </div>
              <div className="w-px h-12 bg-secondary-200"></div>
              <div className="text-center">
                <div className="text-3xl font-bold text-secondary-900">1M+</div>
                <div className="text-sm text-secondary-600">Reads</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-4">
              Why Choose Quotes Platform?
            </h2>
            <p className="text-lg text-secondary-600 max-w-2xl mx-auto">
              We've built a platform that makes sharing and discovering quotes effortless and enjoyable.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} hover className="text-center animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
                <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-primary-500 to-primary-700 rounded-2xl shadow-lg mb-6">
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-secondary-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-secondary-600">
                  {feature.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="text-center bg-gradient-to-br from-primary-600 to-primary-800 border-0 shadow-2xl">
            <div className="py-8">
              <Quote className="w-12 h-12 text-white/80 mx-auto mb-6" />
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Ready to Start Sharing?
              </h2>
              <p className="text-lg text-primary-100 mb-8 max-w-2xl mx-auto">
                Join thousands of users who are already sharing and discovering inspiring quotes.
              </p>
              {!isAuthenticated && (
                <Link to="/register">
                  <Button
                    variant="secondary"
                    size="lg"
                    className="bg-white text-primary-700 hover:bg-primary-50"
                    rightIcon={<ArrowRight className="w-5 h-5" />}
                  >
                    Create Free Account
                  </Button>
                </Link>
              )}
            </div>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-secondary-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg flex items-center justify-center">
                <Quote className="w-4 h-4 text-white" />
              </div>
              <span className="font-semibold text-secondary-900">Quotes Platform</span>
            </div>
            <p className="text-sm text-secondary-500">
              © 2024 Quotes Platform. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
