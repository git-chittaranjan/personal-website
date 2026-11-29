import InfoCard from '../shared/InfoCard';

const Quote = () => {
    return (
        <div className="pt-10 lg:pt-0">
            <div className="max-w-2xl mx-auto">
                <InfoCard>
                    <blockquote className="italic text-gray-200 border-l-4 border-blue-400 pl-4">
                        “Full stack isn't just a skillset — it's a mindset of solving end-to-end problems”
                        <span className="block mt-2 text-right text-sm font-semibold text-gray-500">– Cory House</span>
                    </blockquote>
                </InfoCard>
            </div>
        </div>
    );
};

export default Quote;
