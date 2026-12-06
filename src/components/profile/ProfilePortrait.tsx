'use client';

import { useRouter } from 'next/navigation';
import ProfileCard from './ProfileCard';
import { personalInfo } from '@/data/profile';

export default function ProfilePortrait() {
  const router = useRouter();

  return (
    <div className="profile-card-wrap">
      <ProfileCard
        avatarUrl={personalInfo.avatar || undefined}
        miniAvatarUrl={personalInfo.avatar || undefined}
        name={personalInfo.name}
        title={personalInfo.title}
        handle={personalInfo.name.toLowerCase()}
        status="Web y móvil"
        statusColor="#89bfff"
        contactText="Contacto"
        onContactClick={() => router.push('/contact')}
        theme="dark"
        backdropColor="#142238"
        radius={18}
        holo={0.28}
        glare={0.22}
        tiltStrength={8}
        parallax={5}
        enableMobileTilt={false}
        intro={false}
        className="portfolio-profile-card"
      />
    </div>
  );
}
