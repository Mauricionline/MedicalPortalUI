import HeroSection from './components/HeroSection';
import FeaturesSection from './components/FeaturesSection';
import FeaturedDoctorsSection from './components/FeaturedDoctorsSection';
import TestimonialsSection from './components/TestimonialsSection';

const HomePage = () => {
	return (
		<div>
			<section className="bg-blue-600 text-white py-12">
				<HeroSection />
			</section>

			<section className="py-16 bg-white">
				<FeaturesSection />
			</section>

			<section className="py-16 bg-gray-50">
				<FeaturedDoctorsSection />
			</section>

			{/* <section className="py-16 bg-blue-600 text-white">
				<TestimonialsSection />
			</section> */}
		</div>
	);
};

export default HomePage;