import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import FeaturedListings from '@/components/FeaturedListings';
import PullQuote from '@/components/PullQuote';
import PortfolioRail from '@/components/PortfolioRail';
import FourTenets from '@/components/FourTenets';
import CTABlock from '@/components/CTABlock';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <FeaturedListings />
        <PullQuote />
        <PortfolioRail />
        <FourTenets />
        <CTABlock />
      </main>
      <Footer />
    </>
  );
}
