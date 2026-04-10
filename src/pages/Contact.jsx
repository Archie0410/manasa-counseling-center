import { Mail } from "lucide-react";
import PageBanner from "../components/layout/PageBanner";
import { Card, CardContent } from "../components/ui/Card";
import { Input } from "../components/ui/Input";
import { Textarea } from "../components/ui/Textarea";
import { Button } from "../components/ui/Button";

export default function Contact() {
  return (
    <section className="bg-gray-50 min-h-screen">
      <PageBanner
        title="Contact"
        subtitle="Explore the areas I specialize in and discover how therapy can support your growth and healing."
      />

      <div className="max-w-6xl mx-auto py-16 px-6 grid gap-12 md:grid-cols-2">
        <div className="space-y-8">
          <h2 className="text-3xl font-semibold text-gray-800 mb-4">
            Get in Touch
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Whether you're ready to start therapy or just have a few questions,
            please don't hesitate to reach out. I'll respond within 24-48 hours.
          </p>
          <div className="space-y-5 text-gray-700">
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-indigo-600" />
              <span>info@manasacounselingcenter.com</span>
            </div>
            <div className="flex items-center gap-3" />
            <div className="flex items-center gap-3" />
          </div>
        </div>

        <Card className="shadow-md rounded-2xl">
          <CardContent className="p-8">
            <h3 className="text-2xl font-semibold text-gray-800 mb-6">
              Send a Message
            </h3>
            <form className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Full Name
                </label>
                <Input
                  type="text"
                  placeholder="Your name"
                  className="w-full border-gray-300"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email
                </label>
                <Input
                  type="email"
                  placeholder="you@example.com"
                  className="w-full border-gray-300"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Message
                </label>
                <Textarea
                  placeholder="How can I help you?"
                  className="w-full border-gray-300"
                  rows={5}
                />
              </div>
              <Button className="bg-indigo-600 text-white hover:bg-indigo-700 w-full mt-3">
                Send Message
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
