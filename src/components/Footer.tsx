import { Spacer, P, H3 } from '@undp/design-system-react';
import { Github, Linkedin, Mail, MoveUpRight, PhoneCall } from 'lucide-react';
import { useLocation } from '@tanstack/react-router';

const RESUMES: { prefix: string; file: string }[] = [
  { prefix: '/product', file: '/docs/Resume_UX.pdf' },
  { prefix: '/data-viz', file: '/docs/Resume_DV.pdf' },
];

const DEFAULT_RESUME = '/docs/Resume.pdf'; 


function useResumeUrl() {
  const pathname = useLocation({ select: (l) => l.pathname });
  return (
    RESUMES.find((r) => pathname.startsWith(r.prefix))?.file ?? DEFAULT_RESUME
  );
}

export default function FooterEl() {
  const resumeUrl = useResumeUrl();
  return (
    <>
      <div className='px-6 mx-auto w-full max-w-337'>
        <Spacer size='8xl' />
        <Spacer size='8xl' />
        <P
          className='font-mono shrink-0 text-primary'
          marginBottom='sm'
          size='sm'
        >
          [contact]
        </P>
        <Spacer size='4xl' />
        <div className='flex gap-2 items-center'>
          <H3 className='font-normal leading-normal' marginBottom='none'>
            Let's Talk
          </H3>
          <PhoneCall className='animate-[wave_1s_ease-out_infinite]' />
        </div>
        <Spacer size='lg' />
        <P>Have a project in mind? Let’s talk. Or just come say hi.</P>
        <div className='flex flex-wrap gap-x-4 gap-y-2'>
          <a
            href='https://www.linkedin.com/in/mustafasaifee/'
            target='_blank'
            rel='noopener noreferrer'
            className='rounded-full flex gap-2 items-center bg-grey-05 px-6 py-2 text-[18px] border border-grey-01 hover:border-primary hover:text-primary'
          >
            <Linkedin size={20} />
            LinkedIn
          </a>
          <a
            href='https://github.com/mustafasaifee42'
            target='_blank'
            rel='noopener noreferrer'
            className='rounded-full flex gap-2 items-center bg-grey-05 px-6 py-2 text-[18px] border border-grey-01 hover:border-primary hover:text-primary'
          >
            <Github size={20} />
            Github
          </a>
          <a
            href='mailto:saifee.mustafa@gmail.com'
            target='_blank'
            rel='noopener noreferrer'
            className='rounded-full flex gap-2 items-center bg-grey-05 px-6 py-2 text-[18px] border border-grey-01 hover:border-primary hover:text-primary'
          >
            <Mail size={20} />
            Email
          </a>
        </div>
        <Spacer size='8xl' />
        <Spacer size='8xl' />
      </div>
      <footer>
        <div className='flex max-w-337 mx-auto items-center w-full justify-between p-4 bg-transparent border-t border-gray-400 flex-wrap'>
          <div className='flex items-center gap-6 flex-wrap'>
            <div className='font-sans text-[16px]'>Mustafa Saifee</div>
            <a
              href='https://www.linkedin.com/in/mustafasaifee/'
              target='_blank'
              className='font-sans text-[16px] flex items-center gap-1 bg-transparent'
              rel='noopener noreferrer'
            >
              LinkedIn
              <MoveUpRight size={16} />
            </a>
            <a
              href='https://github.com/mustafasaifee42'
              target='_blank'
              className='font-sans text-[16px] flex items-center gap-1 bg-transparent'
              rel='noopener noreferrer'
            >
              Github
              <MoveUpRight size={16} />
            </a>
            <a
              href='mailto:saifee.mustafa@gmail.com'
              target='_blank'
              rel='noopener noreferrer'
              className='font-sans text-[16px] flex items-center gap-1 bg-transparent'
            >
              Email
              <MoveUpRight size={16} />
            </a>
            <a
              href={resumeUrl}
              target='_blank'
              className='font-sans text-[16px] flex items-center gap-1 bg-transparent'
              rel='noopener noreferrer'
            >
              Resume
              <MoveUpRight size={16} />
            </a>
          </div>
          <div className='font-sans text-[16px]'>© 2026</div>
        </div>
      </footer>
    </>
  );
}
