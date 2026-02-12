import { GraduationCap, Briefcase } from 'lucide-react';

interface DoctorProfileSectionProps {
  name: string;
  bio: string;
  education: string[];
  experience: string[];
}

export default function DoctorProfileSection({ 
  name, 
  bio, 
  education, 
  experience 
}: DoctorProfileSectionProps) {
  return (
    <section className="py-12 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Bio */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Tentang {name.split(',')[0]}
            </h2>
            <p className="text-gray-700 leading-relaxed">
              {bio}
            </p>
          </div>

          {/* Education & Experience - Compact */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Education */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <GraduationCap className="h-5 w-5 text-success-600" />
                <h3 className="text-lg font-semibold text-gray-900">Pendidikan</h3>
              </div>
              <ul className="space-y-2">
                {education.map((item, index) => (
                  <li key={index} className="text-gray-700 text-sm pl-4 border-l-2 border-success-200">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Experience */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Briefcase className="h-5 w-5 text-success-600" />
                <h3 className="text-lg font-semibold text-gray-900">Pengalaman</h3>
              </div>
              <ul className="space-y-2">
                {experience.map((item, index) => (
                  <li key={index} className="text-gray-700 text-sm pl-4 border-l-2 border-success-200">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}