import React from "react";
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Send,
  MessageSquare,
  AtSign,
} from "lucide-react";

const Contact = () => {
  return (
    <section
      id="contact"
      className="py-20 bg-slate-50 relative overflow-hidden"
    >
      {/* Background Decorative Elements */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-full max-w-lg h-64 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob"></div>

      {/* Floating Icons */}
      <div className="absolute top-20 left-10 animate-pulse opacity-10 hidden md:block">
        <MessageSquare size={48} className="text-blue-600" />
      </div>
      <div className="absolute bottom-20 right-10 animate-float opacity-10 hidden lg:block">
        <AtSign size={64} className="text-indigo-400" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            Get In Touch
          </h2>
          <div className="mt-2 h-1 w-20 bg-blue-700 mx-auto rounded-full"></div>
          <p className="mt-4 text-lg text-slate-600">
            Available for entry-level roles across IT, administrative, retail,
            and operational departments. Let's discuss how I can add value to
            your organization.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          {/* Contact Information */}
          <div className="bg-slate-900 text-white p-10 md:p-14 flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
              <p className="text-slate-300 mb-10 text-lg">
                I am currently based in Gangtok and actively looking for
                full-time opportunities. Reach out via phone or email for
                inquiries.
              </p>

              <div className="space-y-8">
                <div className="flex items-start">
                  <Phone className="h-6 w-6 text-blue-400 mt-1 flex-shrink-0" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-slate-400 uppercase tracking-wider mb-1">
                      Phone
                    </p>
                    <p className="text-lg font-semibold break-all text-white">
                      +91-9907360720
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <Mail className="h-6 w-6 text-blue-400 mt-1 flex-shrink-0" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-slate-400 uppercase tracking-wider mb-1">
                      Email
                    </p>
                    <p className="text-lg font-semibold break-all text-white">
                      divyahchettri@gmail.com
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <MapPin className="h-6 w-6 text-blue-400 mt-1 flex-shrink-0" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-slate-400 uppercase tracking-wider mb-1">
                      Location
                    </p>
                    <p className="text-lg font-semibold text-white">
                      Gangtok, Sikkim
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-slate-700">
              <p className="text-sm font-medium text-slate-400 uppercase tracking-wider mb-4">
                Connect With Me
              </p>
              <div className="flex space-x-4">
                <a
                  href="https://www.linkedin.com/in/divyash-chettri-374722306"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-slate-800 p-3 rounded-full hover:bg-blue-600 hover:scale-110 transition-all duration-300 cursor-pointer group"
                >
                  <Linkedin className="h-5 w-5 text-slate-300 group-hover:text-white" />
                </a>
              </div>
            </div>
          </div>

          {/* Quick Contact Form */}
          <div className="p-10 md:p-14">
            <h3 className="text-2xl font-bold text-slate-900 mb-2">
              Send a Message
            </h3>

            <form
              className="space-y-6"
              action="https://formspree.io/f/xvzblrdo"
              method="POST"
            >
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-slate-700 mb-2"
                >
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition-colors shadow-sm"
                  placeholder="Your Name"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-slate-700 mb-2"
                >
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition-colors shadow-sm"
                  placeholder="your.email@example.com"
                />
              </div>
              <div>
                <label
                  htmlFor="subject"
                  className="block text-sm font-medium text-slate-700 mb-2"
                >
                  Subject
                </label>
                <select
                  id="subject"
                  name="subject"
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 bg-white transition-colors shadow-sm text-slate-700"
                >
                  <option value="Job Opportunity">Job Opportunity</option>
                  <option value="Interview Invitation">
                    Interview Invitation
                  </option>
                  <option value="General Inquiry">General Inquiry</option>
                </select>
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-slate-700 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition-colors shadow-sm"
                  placeholder="Hello Divyash..."
                ></textarea>
              </div>

              {/* Formspree Spam Protection */}
              <input type="text" name="_gotcha" style={{ display: "none" }} />

              <button
                type="submit"
                className="w-full flex justify-center items-center px-6 py-4 border border-transparent rounded-lg shadow-sm text-base font-medium text-white bg-blue-700 hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-600 transition-colors"
              >
                <Send className="w-5 h-5 mr-2" />
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
