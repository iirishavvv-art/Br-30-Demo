import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { MapPin, Phone, Clock, ChevronRight, Star, CalendarHeart, Users, PartyPopper, Briefcase, Sparkles, Utensils, CheckCircle } from "lucide-react";
import { SiZomato } from "react-icons/si";

import heroBg from "@assets/Screenshot_20260610_181919_Google_1781097381679.jpg";
import interior1 from "@assets/Screenshot_20260610_181942_Google_1781097381597.jpg";
import interior2 from "@assets/Screenshot_20260610_181950_Google_1781097381554.jpg";
import eventsBg from "@assets/Screenshot_20260610_181933_Google_1781097381637.jpg";
import logoImage from "@assets/Screenshot_20260610_182007_Google_1781097381473.jpg";

import butterChicken from "@/assets/images/butter-chicken.png";
import dalMakhani from "@/assets/images/dal-makhani.png";
import tandooriRoti from "@/assets/images/tandoori-roti.png";
import chickenBiryani from "@/assets/images/chicken-biryani.png";
import paneerTikka from "@/assets/images/paneer-tikka.png";

const MENU_DATA = {
  Starters: [
    { id: "s1", name: "Paneer Tikka", price: 280, desc: "Smoky charred cottage cheese with mint chutney", image: paneerTikka },
    { id: "s2", name: "Soya Chaap", price: 250, desc: "Tandoori marinated soya chunks, grilled to perfection" },
    { id: "s3", name: "Chicken Tikka", price: 320, desc: "Classic tandoori chicken chunks with robust spices" },
    { id: "s4", name: "Crispy Corn", price: 190, desc: "Wok-tossed sweet corn with salt and pepper" },
  ],
  Mains: [
    { id: "m1", name: "Butter Chicken", price: 450, desc: "Tender chicken in a rich, creamy tomato gravy", image: butterChicken },
    { id: "m2", name: "Dal Makhani", price: 290, desc: "Slow-cooked black lentils with white butter", image: dalMakhani },
    { id: "m3", name: "Chicken Biryani", price: 380, desc: "Aromatic basmati rice layered with spiced chicken", image: chickenBiryani },
    { id: "m4", name: "Kadhai Paneer", price: 320, desc: "Cottage cheese tossed with bell peppers and whole spices" },
    { id: "m5", name: "Mutton Rogan Josh", price: 480, desc: "Kashmiri style slow-cooked mutton curry" },
  ],
  Breads: [
    { id: "b1", name: "Tandoori Roti Basket", price: 150, desc: "Assortment of hot tandoori rotis", image: tandooriRoti },
    { id: "b2", name: "Garlic Naan", price: 65, desc: "Soft flatbread topped with garlic and butter" },
    { id: "b3", name: "Lachha Paratha", price: 55, desc: "Layered whole wheat bread" },
  ],
  Beverages: [
    { id: "d1", name: "Sweet Lassi", price: 120, desc: "Traditional sweet yogurt drink" },
    { id: "d2", name: "Masala Chaas", price: 90, desc: "Spiced buttermilk with roasted cumin" },
    { id: "d3", name: "Fresh Lime Soda", price: 80, desc: "Refreshing lime drink" },
  ],
  Specials: [
    { id: "sp1", name: "Highway Thali", price: 350, desc: "A hearty complete meal — dal, sabzi, roti, rice, raita & pickle" },
    { id: "sp2", name: "Dhaba Special Chicken", price: 420, desc: "Chef's secret spice blend, slow-cooked on charcoal" },
    { id: "sp3", name: "Paya Soup", price: 180, desc: "Traditional trotters soup, slow-cooked overnight" },
  ],
};

const EVENTS_DATA = [
  { title: "Birthday Bash", icon: PartyPopper, desc: "Make every birthday a grand celebration with special décor & customized cakes" },
  { title: "Corporate Events", icon: Briefcase, desc: "Professional setups for business lunches, team outings & client dinners" },
  { title: "Theme Parties", icon: Sparkles, desc: "Fully themed experiences — from traditional desi nights to festive events" },
  { title: "Private Dining", icon: Utensils, desc: "Exclusive private dining space for intimate gatherings & family occasions" },
];

const GALLERY_IMAGES = [heroBg, interior1, interior2, eventsBg, logoImage];

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

export default function Home() {
  const aboutRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const eventsRef = useRef<HTMLDivElement>(null);
  const reservationRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);

  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [demoModalType, setDemoModalType] = useState<"reservation" | "event" | "order">("reservation");
  const [reservationSubmitted, setReservationSubmitted] = useState(false);

  const [resData, setResData] = useState({
    name: "", phone: "", date: "", time: "", guests: "2", requests: "",
  });

  const scrollTo = (ref: React.RefObject<HTMLDivElement>) => {
    ref.current?.scrollIntoView({ behavior: "smooth" });
  };

  const showDemo = (type: "reservation" | "event" | "order") => {
    setDemoModalType(type);
    setDemoModalOpen(true);
  };

  const handleReservation = (e: React.FormEvent) => {
    e.preventDefault();
    setReservationSubmitted(true);
    setTimeout(() => {
      setReservationSubmitted(false);
      setResData({ name: "", phone: "", date: "", time: "", guests: "2", requests: "" });
      showDemo("reservation");
    }, 800);
  };

  const demoMessages = {
    reservation: {
      title: "Reservation Received!",
      desc: "In the live version, this form will send your reservation details directly to the restaurant via WhatsApp. The owner will confirm your booking within minutes.",
    },
    event: {
      title: "Event Inquiry Sent!",
      desc: "In the live version, clicking this will open WhatsApp with a pre-filled event inquiry message to the restaurant team. They will reach out to plan your event.",
    },
    order: {
      title: "Online Ordering Active!",
      desc: "In the live version, this button will redirect to the restaurant's live Zomato page so customers can place orders for delivery or takeaway directly.",
    },
  };

  return (
    <div className="min-h-screen bg-background overflow-x-hidden text-foreground">

      {/* Demo Banner */}
      <div className="bg-accent text-accent-foreground text-center py-2.5 text-sm font-semibold tracking-wide z-50 relative w-full">
        This is a demo website — contact us to get your restaurant's live website built!
      </div>

      {/* Demo Modal */}
      <Dialog open={demoModalOpen} onOpenChange={setDemoModalOpen}>
        <DialogContent className="sm:max-w-md rounded-2xl">
          <DialogHeader>
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                <CheckCircle className="w-8 h-8 text-primary" />
              </div>
            </div>
            <DialogTitle className="font-serif text-2xl text-center">{demoMessages[demoModalType].title}</DialogTitle>
            <DialogDescription className="text-center text-base leading-relaxed pt-2">
              {demoMessages[demoModalType].desc}
            </DialogDescription>
          </DialogHeader>
          <div className="mt-4 p-4 rounded-xl bg-muted text-sm text-muted-foreground text-center">
            This feature will be fully active once the restaurant owner approves and goes live.
          </div>
          <Button className="w-full mt-2" onClick={() => setDemoModalOpen(false)}>Got It</Button>
        </DialogContent>
      </Dialog>

      {/* Navbar */}
      <nav className="fixed top-10 left-0 w-full z-40 bg-background/90 backdrop-blur-md border-b border-border shadow-sm">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div
            className="font-serif text-2xl font-bold text-primary tracking-tight cursor-pointer"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            Dhaba BR30
          </div>
          <div className="hidden md:flex gap-6 font-semibold text-sm">
            <button onClick={() => scrollTo(aboutRef)} className="hover:text-accent transition-colors">About</button>
            <button onClick={() => scrollTo(menuRef)} className="hover:text-accent transition-colors">Menu</button>
            <button onClick={() => scrollTo(eventsRef)} className="hover:text-accent transition-colors">Events</button>
            <button onClick={() => scrollTo(contactRef)} className="hover:text-accent transition-colors">Contact</button>
          </div>
          <Button onClick={() => scrollTo(reservationRef)} className="hidden md:flex" data-testid="nav-reserve-btn">
            Book a Table
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-[95vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80 z-10" />
          <img src={heroBg} alt="Dhaba BR30 Exterior" className="w-full h-full object-cover scale-105" style={{ transform: "scale(1.05)" }} />
        </div>

        <div className="container relative z-20 px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
          >
            <motion.p
              initial={{ opacity: 0, letterSpacing: "0.4em" }}
              animate={{ opacity: 1, letterSpacing: "0.2em" }}
              transition={{ duration: 1, delay: 0.2 }}
              className="text-orange-300 font-semibold text-sm uppercase tracking-[0.25em] mb-4"
            >
              Sitamarhi, Bihar — Est. on SH-52
            </motion.p>
            <h1
              className="font-serif text-6xl md:text-9xl font-bold text-white mb-4 drop-shadow-2xl"
              style={{ textShadow: "0 4px 30px rgba(0,0,0,0.6)" }}
            >
              Dhaba BR30
            </h1>
            <p className="text-xl md:text-3xl text-orange-200 font-serif italic mb-10 drop-shadow-lg">
              "From Highway to Happiness"
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                size="lg"
                className="bg-[#E23744] hover:bg-[#c0303c] text-white text-lg h-14 px-8 rounded-full shadow-xl flex items-center gap-2 transition-transform hover:scale-105"
                onClick={() => showDemo("order")}
                data-testid="hero-zomato-btn"
              >
                <SiZomato className="w-5 h-5" />
                Order on Zomato
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="bg-white/10 hover:bg-white/20 text-white border-white/40 text-lg h-14 px-8 rounded-full backdrop-blur-sm transition-transform hover:scale-105"
                onClick={() => scrollTo(reservationRef)}
                data-testid="hero-reserve-btn"
              >
                Reserve a Table
              </Button>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20">
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-8 h-8 rounded-full border-2 border-white/50 flex items-center justify-center cursor-pointer"
            onClick={() => scrollTo(aboutRef)}
          >
            <ChevronRight className="w-4 h-4 text-white rotate-90" />
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section ref={aboutRef} className="py-24 bg-card relative">
        <div className="container px-4">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div {...fadeUp}>
              <p className="text-accent font-semibold uppercase tracking-widest text-sm mb-3">Our Story</p>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary mb-6">A Taste of Tradition</h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Located on the bustling SH-52, Dhaba BR30 isn't just a pitstop — it's a destination. We bring the authentic, robust flavors of a traditional highway dhaba and elevate them into a warm, welcoming dining experience.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                Whether you're stopping by with family or celebrating a milestone, the golden glow of our dining room and the aroma of fresh tandoor breads promise a meal you won't forget.
              </p>
              <div className="flex gap-8">
                {[["500+", "Happy Families"], ["50+", "Menu Items"], ["5", "Star Experience"]].map(([num, label]) => (
                  <div key={label}>
                    <div className="font-serif text-3xl font-bold text-primary">{num}</div>
                    <div className="text-sm text-muted-foreground">{label}</div>
                  </div>
                ))}
              </div>
            </motion.div>
            <div className="relative h-[500px]">
              <motion.img
                src={interior1}
                alt="Dhaba Interior"
                className="w-4/5 h-80 object-cover rounded-2xl shadow-xl absolute top-0 right-0"
                {...fadeUp}
              />
              <motion.img
                src={interior2}
                alt="Cozy Atmosphere"
                className="w-3/5 h-64 object-cover rounded-2xl shadow-2xl absolute bottom-0 left-0 border-8 border-card"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
              />
              <motion.img
                src={logoImage}
                alt="Dhaba BR30 Menu"
                className="w-28 h-28 object-cover rounded-xl shadow-2xl absolute top-48 left-1/3 border-4 border-card"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.5 }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section ref={menuRef} className="py-24 bg-background">
        <div className="container px-4">
          <div className="text-center mb-6">
            <p className="text-accent font-semibold uppercase tracking-widest text-sm mb-3">What We Serve</p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary mb-4">Our Menu</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-6">
              Handcrafted recipes passed down through generations, made fresh every day.
            </p>
            <Button
              size="lg"
              className="bg-[#E23744] hover:bg-[#c0303c] text-white rounded-full px-8 h-12 flex items-center gap-2 mx-auto transition-transform hover:scale-105"
              onClick={() => showDemo("order")}
              data-testid="menu-zomato-btn"
            >
              <SiZomato className="w-5 h-5" />
              Order via Zomato
            </Button>
          </div>

          <Tabs defaultValue="Mains" className="w-full mt-12">
            <TabsList className="flex flex-wrap justify-center gap-2 h-auto bg-transparent mb-12">
              {Object.keys(MENU_DATA).map((category) => (
                <TabsTrigger
                  key={category}
                  value={category}
                  className="data-[state=active]:bg-primary data-[state=active]:text-white rounded-full px-6 py-3 text-base transition-all border border-border"
                >
                  {category}
                </TabsTrigger>
              ))}
            </TabsList>

            {Object.entries(MENU_DATA).map(([category, items]) => (
              <TabsContent key={category} value={category} className="mt-0">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {items.map((item, i) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.08 }}
                    >
                      <Card className="h-full overflow-hidden hover:shadow-xl transition-all duration-300 border-border/50 group bg-card hover:-translate-y-1">
                        {"image" in item && item.image && (
                          <div className="relative h-48 overflow-hidden">
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                            />
                          </div>
                        )}
                        <CardContent className="p-6">
                          <div className="flex justify-between items-start mb-2">
                            <h3 className="font-serif text-xl font-bold">{item.name}</h3>
                            <span className="font-bold text-primary text-lg whitespace-nowrap ml-2">₹{item.price}</span>
                          </div>
                          <p className="text-muted-foreground text-sm">{item.desc}</p>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      {/* Events Section */}
      <section ref={eventsRef} className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-primary/92 z-10" />
          <img src={eventsBg} alt="Events at Dhaba" className="w-full h-full object-cover" />
        </div>

        <div className="container relative z-20 px-4">
          <div className="text-center mb-16 text-white">
            <p className="text-orange-300 font-semibold uppercase tracking-widest text-sm mb-3">Private Events</p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">Celebrate With Us</h2>
            <p className="text-lg text-white/80 max-w-2xl mx-auto">
              From intimate private dinners to grand corporate gatherings, our venue transforms to match your vision.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {EVENTS_DATA.map((event, i) => (
              <motion.div
                key={event.title}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-2xl text-white hover:bg-white/20 transition-all cursor-pointer group hover:-translate-y-1"
                onClick={() => showDemo("event")}
                data-testid={`event-card-${event.title.toLowerCase().replace(/\s/g, "-")}`}
              >
                <event.icon className="w-12 h-12 mx-auto mb-4 text-orange-300 group-hover:scale-110 transition-transform" />
                <h3 className="font-bold text-xl text-center mb-2">{event.title}</h3>
                <p className="text-sm text-white/70 text-center leading-relaxed mb-4">{event.desc}</p>
                <p className="text-sm text-orange-200 flex items-center justify-center gap-1 font-semibold group-hover:gap-2 transition-all">
                  Inquire Now <ChevronRight className="w-4 h-4" />
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-24 bg-card">
        <div className="container px-4">
          <div className="text-center mb-12">
            <p className="text-accent font-semibold uppercase tracking-widest text-sm mb-3">Inside Dhaba BR30</p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary">The Dhaba Experience</h2>
          </div>
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
            {GALLERY_IMAGES.map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 3) * 0.15 }}
                className="break-inside-avoid overflow-hidden rounded-xl shadow-md group relative cursor-pointer"
              >
                <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity z-10 rounded-xl" />
                <img
                  src={img}
                  alt={`Gallery ${i + 1}`}
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Reservation Section */}
      <section ref={reservationRef} className="py-24 bg-background">
        <div className="container px-4 max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-accent font-semibold uppercase tracking-widest text-sm mb-3">Table Booking</p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary">Reserve Your Table</h2>
          </div>
          <Card className="shadow-2xl border-none overflow-hidden rounded-3xl">
            <div className="grid md:grid-cols-5">
              <div className="md:col-span-2 bg-primary p-8 text-white flex flex-col justify-center">
                <h3 className="font-serif text-3xl font-bold mb-4">Book Your Table</h3>
                <p className="text-white/80 mb-8 leading-relaxed">
                  Secure your spot for an unforgettable dining experience. We recommend booking in advance for weekends and holidays.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-orange-300 shrink-0" />
                    <span>Open 11 AM - 11 PM Daily</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-orange-300 shrink-0" />
                    <span>+91 XXXXX XXXXX</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-orange-300 shrink-0" />
                    <span>SH-52, Near Bajaj Agency, Sitamarhi</span>
                  </div>
                </div>
              </div>
              <div className="md:col-span-3 p-8 md:p-12 bg-card">
                {reservationSubmitted ? (
                  <div className="flex flex-col items-center justify-center h-full py-8 gap-4">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center"
                    >
                      <CheckCircle className="w-8 h-8 text-green-600" />
                    </motion.div>
                    <p className="font-serif text-xl font-bold text-center">Reservation Submitted!</p>
                  </div>
                ) : (
                  <form onSubmit={handleReservation} className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="res-name">Full Name</Label>
                        <Input id="res-name" required placeholder="Your name" value={resData.name} onChange={(e) => setResData({ ...resData, name: e.target.value })} className="bg-background" data-testid="input-res-name" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="res-phone">Phone Number</Label>
                        <Input id="res-phone" required type="tel" placeholder="+91 XXXXX XXXXX" value={resData.phone} onChange={(e) => setResData({ ...resData, phone: e.target.value })} className="bg-background" data-testid="input-res-phone" />
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="res-date">Date</Label>
                        <Input id="res-date" required type="date" value={resData.date} onChange={(e) => setResData({ ...resData, date: e.target.value })} className="bg-background" data-testid="input-res-date" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="res-time">Time</Label>
                        <Input id="res-time" required type="time" value={resData.time} onChange={(e) => setResData({ ...resData, time: e.target.value })} className="bg-background" data-testid="input-res-time" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="res-guests">Guests</Label>
                        <Input id="res-guests" required type="number" min="1" max="50" value={resData.guests} onChange={(e) => setResData({ ...resData, guests: e.target.value })} className="bg-background" data-testid="input-res-guests" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="res-requests">Special Requests (Optional)</Label>
                      <Textarea id="res-requests" rows={3} value={resData.requests} onChange={(e) => setResData({ ...resData, requests: e.target.value })} className="bg-background resize-none" placeholder="Anniversary, dietary needs, high chair, etc." data-testid="input-res-requests" />
                    </div>
                    <Button type="submit" size="lg" className="w-full text-lg h-14 rounded-xl" data-testid="btn-submit-reservation">
                      Confirm Reservation
                    </Button>
                  </form>
                )}
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Footer / Contact */}
      <footer ref={contactRef} className="bg-[#1A100C] text-white pt-20 pb-10">
        <div className="container px-4">
          <div className="grid md:grid-cols-3 gap-12 mb-16">
            <div>
              <h3 className="font-serif text-3xl font-bold text-primary mb-4">Dhaba BR30</h3>
              <p className="text-white/60 italic text-sm mb-6">"From Highway to Happiness"</p>
              <p className="text-white/70 mb-6 leading-relaxed">
                Experience the authentic taste of highway dhabas with the comfort and warmth of a premium restaurant.
              </p>
              <Button
                className="bg-[#E23744] hover:bg-[#c0303c] text-white rounded-full px-6 flex items-center gap-2 transition-transform hover:scale-105"
                onClick={() => showDemo("order")}
                data-testid="footer-zomato-btn"
              >
                <SiZomato className="w-4 h-4" />
                Order on Zomato
              </Button>
            </div>

            <div>
              <h4 className="font-bold text-xl mb-6 font-serif">Quick Links</h4>
              <ul className="space-y-3 text-white/70">
                <li><button onClick={() => scrollTo(aboutRef)} className="hover:text-primary transition-colors">About Us</button></li>
                <li><button onClick={() => scrollTo(menuRef)} className="hover:text-primary transition-colors">Our Menu</button></li>
                <li><button onClick={() => scrollTo(eventsRef)} className="hover:text-primary transition-colors">Events & Parties</button></li>
                <li><button onClick={() => scrollTo(reservationRef)} className="hover:text-primary transition-colors">Reserve a Table</button></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-xl mb-6 font-serif">Visit Us</h4>
              <ul className="space-y-4 text-white/70">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-primary shrink-0 mt-1" />
                  <span>SH-52, Near Bajaj Agency,<br />Sitamarhi, Bihar</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-primary shrink-0" />
                  <span>+91 XXXXX XXXXX</span>
                </li>
                <li className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-primary shrink-0" />
                  <span>Mon–Sun: 11:00 AM – 11:00 PM</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 text-center text-white/50 text-sm">
            <p>&copy; {new Date().getFullYear()} Dhaba BR30. All rights reserved. | Demo Site Showcase</p>
          </div>
        </div>
      </footer>

    </div>
  );
}
