'use client'

import { useState, useEffect } from 'react'
import NotificationCard from './components/NotificationCard'
import { notifications } from './data/notifications'

export default function HomePage() {
  const [filteredNotifications, setFilteredNotifications] = useState(notifications)
  const [selectedFilter, setSelectedFilter] = useState('all')
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 800)
    return () => clearTimeout(timer)
  }, [])

  const handleFilterChange = (filter) => {
    setSelectedFilter(filter)
    if (filter === 'all') {
      setFilteredNotifications(notifications)
    } else {
      setFilteredNotifications(notifications.filter(n => n.category.toLowerCase() === filter))
    }
  }

  const getStats = () => {
    const jobs = notifications.filter(n => n.category === 'Job').length
    const results = notifications.filter(n => n.category === 'Result').length
    return { jobs, results, total: notifications.length }
  }

  const stats = getStats()

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-secondary-50">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-secondary-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 via-white to-primary-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center animate-fade-in">
            <h1 className="text-4xl md:text-6xl font-bold text-secondary-900 mb-6">
              Latest Government
              <span className="block text-primary-600">Jobs & Results</span>
            </h1>
            <p className="text-xl text-secondary-600 mb-8 max-w-3xl mx-auto">
              Stay updated with the latest government job notifications and exam results from top organizations across India
            </p>
            
            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-2xl mx-auto">
              <div className="bg-white rounded-lg p-6 shadow-sm border border-secondary-200 animate-slide-up" style={{animationDelay: '0.2s'}}>
                <div className="text-3xl font-bold text-primary-600">{stats.total}</div>
                <div className="text-secondary-600">Total Notifications</div>
              </div>
              <div className="bg-white rounded-lg p-6 shadow-sm border border-secondary-200 animate-slide-up" style={{animationDelay: '0.3s'}}>
                <div className="text-3xl font-bold text-green-600">{stats.jobs}</div>
                <div className="text-secondary-600">Job Openings</div>
              </div>
              <div className="bg-white rounded-lg p-6 shadow-sm border border-secondary-200 animate-slide-up" style={{animationDelay: '0.4s'}}>
                <div className="text-3xl font-bold text-blue-600">{stats.results}</div>
                <div className="text-secondary-600">Results Declared</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filter Tabs */}
          <div className="flex flex-col sm:flex-row items-center justify-between mb-12">
            <h2 className="text-3xl font-bold text-secondary-900 mb-6 sm:mb-0">
              Recent Notifications
            </h2>
            
            <div className="flex items-center space-x-2 bg-white rounded-lg p-1 shadow-sm border border-secondary-200">
              <button
                onClick={() => handleFilterChange('all')}
                className={`px-6 py-2 rounded-md font-medium transition-all ${
                  selectedFilter === 'all'
                    ? 'bg-primary-600 text-white shadow-sm'
                    : 'text-secondary-600 hover:text-primary-600'
                }`}
              >
                All
              </button>
              <button
                onClick={() => handleFilterChange('job')}
                className={`px-6 py-2 rounded-md font-medium transition-all ${
                  selectedFilter === 'job'
                    ? 'bg-green-600 text-white shadow-sm'
                    : 'text-secondary-600 hover:text-green-600'
                }`}
              >
                Jobs
              </button>
              <button
                onClick={() => handleFilterChange('result')}
                className={`px-6 py-2 rounded-md font-medium transition-all ${
                  selectedFilter === 'result'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-secondary-600 hover:text-blue-600'
                }`}
              >
                Results
              </button>
            </div>
          </div>

          {/* Notifications Grid */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredNotifications.map((notification, index) => (
              <NotificationCard 
                key={notification.id} 
                notification={notification} 
                index={index}
              />
            ))}
          </div>

          {/* Empty State */}
          {filteredNotifications.length === 0 && (
            <div className="text-center py-16 animate-fade-in">
              <svg className="mx-auto h-12 w-12 text-secondary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <h3 className="mt-2 text-sm font-medium text-secondary-900">No notifications found</h3>
              <p className="mt-1 text-sm text-secondary-500">
                Try adjusting your filter or check back later for new updates.
              </p>
            </div>
          )}

          {/* Newsletter Subscription */}
          <div className="mt-20 bg-gradient-to-r from-primary-600 to-primary-700 rounded-2xl p-8 md:p-12 text-center animate-fade-in">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Never Miss an Update
            </h3>
            <p className="text-primary-100 mb-8 max-w-2xl mx-auto">
              Subscribe to get instant notifications about new job openings and exam results directly in your inbox
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg border-0 focus:ring-2 focus:ring-white focus:outline-none"
              />
              <button className="bg-white text-primary-600 px-8 py-3 rounded-lg font-medium hover:bg-primary-50 transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-secondary-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-primary-600 to-primary-700 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <span className="text-xl font-bold text-secondary-900">JobPortal</span>
              </div>
              <p className="text-secondary-600 mb-4">
                Your trusted source for the latest government job notifications and exam results. Stay ahead in your career journey with timely updates and comprehensive information.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-secondary-400 hover:text-primary-600 transition-colors">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                  </svg>
                </a>
                <a href="#" className="text-secondary-400 hover:text-primary-600 transition-colors">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z"/>
                  </svg>
                </a>
                <a href="#" className="text-secondary-400 hover:text-primary-600 transition-colors">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold text-secondary-900 mb-4">Quick Links</h4>
              <ul className="space-y-3">
                <li><a href="/jobs" className="text-secondary-600 hover:text-primary-600 transition-colors">Latest Jobs</a></li>
                <li><a href="/results" className="text-secondary-600 hover:text-primary-600 transition-colors">Exam Results</a></li>
                <li><a href="#" className="text-secondary-600 hover:text-primary-600 transition-colors">Syllabus</a></li>
                <li><a href="#" className="text-secondary-600 hover:text-primary-600 transition-colors">Admit Cards</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold text-secondary-900 mb-4">Support</h4>
              <ul className="space-y-3">
                <li><a href="#" className="text-secondary-600 hover:text-primary-600 transition-colors">Contact Us</a></li>
                <li><a href="#" className="text-secondary-600 hover:text-primary-600 transition-colors">FAQ</a></li>
                <li><a href="#" className="text-secondary-600 hover:text-primary-600 transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="text-secondary-600 hover:text-primary-600 transition-colors">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-secondary-200 mt-12 pt-8 text-center text-secondary-600">
            <p>&copy; 2024 JobPortal. All rights reserved. Built with ❤️ for job aspirants.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}