import { NextPage } from 'next';
import Head from 'next/head';
import Link from 'next/link';
import { ArrowRight, Check, Users, LayoutGrid, Clock, BarChart } from 'lucide-react';

const Home: NextPage = () => {
  const features = [
    {
      icon: <LayoutGrid className="w-6 h-6" />,
      title: "Intuitive Dashboard",
      description: "Manage all your projects from one centralized view"
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Team Collaboration",
      description: "Real-time updates and task assignments"
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Time Tracking",
      description: "Monitor project progress with built-in timelines"
    },
    {
      icon: <BarChart className="w-6 h-6" />,
      title: "Advanced Analytics",
      description: "Visual reports to track team performance"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <Head>
        <title>Project Management Tool | Collaborate Efficiently</title>
        <meta name="description" content="The ultimate collaborative project management solution for modern teams" />
      </Head>

      {/* Navigation */}
      <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-blue-500 rounded-lg"></div>
          <span className="text-xl font-bold text-gray-800">TaskFlow</span>
        </div>
        <div className="flex items-center space-x-6">
          <Link href="/features" className="text-gray-600 hover:text-blue-500 transition">
            Features
          </Link>
          <Link href="/pricing" className="text-gray-600 hover:text-blue-500 transition">
            Pricing
          </Link>
          <Link href="/auth/login" className="text-gray-600 hover:text-blue-500 transition">
            Sign In
          </Link>
          <Link 
            href="/auth/register" 
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition flex items-center space-x-1"
          >
            <span>Get Started</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container mx-auto px-6 py-20 text-center">
        <h1 className="text-5xl font-bold text-gray-900 mb-6 max-w-3xl mx-auto">
          Streamline Your Team's <span className="text-blue-500">Workflow</span>
        </h1>
        <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
          The all-in-one project management platform that helps teams deliver work faster and more efficiently.
        </p>
        <div className="flex justify-center space-x-4">
          <Link 
            href="/auth/register" 
            className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition flex items-center space-x-2"
          >
            <span>Go To Dashboard</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
          <Link 
            href="#" 
            className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition"
          >
            Watch Demo
          </Link>
        </div>
        
        {/* Hero Image */}
        <div className="mt-16 bg-white p-2 rounded-xl shadow-xl max-w-5xl mx-auto">
          <div className="bg-gray-100 rounded-lg h-96 w-full flex items-center justify-center">
            <span className="text-gray-400">Dashboard Preview</span>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-6 py-20 bg-white">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Powerful Features</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Everything you need to manage projects, collaborate with your team, and hit deadlines.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-gray-50 p-6 rounded-xl hover:shadow-md transition">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4 text-blue-500">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-500 text-white py-20">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to transform your workflow?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join thousands of teams who are already managing their projects more efficiently.
          </p>
          <Link 
            href="/auth/register" 
            className="inline-flex items-center px-8 py-4 bg-white text-blue-500 rounded-lg hover:bg-gray-100 transition font-medium text-lg"
          >
            Get Started for Free
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-blue-500 rounded-lg"></div>
                <span className="text-xl font-bold text-white">TaskFlow</span>
              </div>
              <p className="text-sm">The modern project management platform for teams of all sizes.</p>
            </div>
            <div>
              <h4 className="text-white font-medium mb-4">Product</h4>
              <ul className="space-y-2">
                <li><Link href="/features" className="hover:text-white transition">Features</Link></li>
                <li><Link href="/pricing" className="hover:text-white transition">Pricing</Link></li>
                <li><Link href="/integrations" className="hover:text-white transition">Integrations</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-medium mb-4">Resources</h4>
              <ul className="space-y-2">
                <li><Link href="/blog" className="hover:text-white transition">Blog</Link></li>
                <li><Link href="/support" className="hover:text-white transition">Support</Link></li>
                <li><Link href="/documentation" className="hover:text-white transition">Documentation</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-medium mb-4">Company</h4>
              <ul className="space-y-2">
                <li><Link href="/about" className="hover:text-white transition">About</Link></li>
                <li><Link href="/careers" className="hover:text-white transition">Careers</Link></li>
                <li><Link href="/contact" className="hover:text-white transition">Contact</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-12 pt-8 text-sm text-center">
            © {new Date().getFullYear()} TaskFlow. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;