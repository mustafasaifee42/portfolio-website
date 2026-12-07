import { Link } from '@tanstack/react-router';
import { H2, H3, Spacer, P, MarkdownRenderer } from '@undp/design-system-react';
import { H5 } from '@undp/design-system-react/Typography';
import { Mail, Download, Terminal } from 'lucide-react';

import { ProjectData } from '@/ProjectData';
import TagsList from '@/components/TagsList';
import { LinkOrDiv } from '@/components/LinkOrDiv';

export default function ProductPage() {
  const orderedProjects = ProjectData.filter(d => d.productOrder !== -1).sort(
    (a, b) => a.productOrder - b.productOrder,
  );
  return (
    <>
      <div className='parent relative min-h-screen w-full justify-center flex flex-col'>
        <div className='px-6 max-w-337 mx-auto py-50 w-full'>
          <H2 className='animate-blur-in font-normal'>
            <span className='text-subtle-foreground'>Hello! I'm</span> Mustafa
            Saifee
          </H2>
          <H2 className='animate-blur-in font-normal'>
            Product design for technical users
          </H2>
          <H3 className='animate-blur-in font-normal leading-normal'>
            I design developer tools, cloud consoles and B2B platforms for
            experts — data engineers, satellite operators, grid analysts — and
            take them from research and information architecture to shipped
            React code.
          </H3>
          <Spacer size='xl' />
          <div className='flex gap-4 animate-blur-in'>
            <a
              href='mailto:saifee.mustafa@gmail.com'
              target='_blank'
              rel='noopener noreferrer'
              className='rounded-full flex gap-2 items-center bg-primary px-6 py-2 text-[18px] text-white hover:bg-primary-hover'
            >
              <Mail size={20} />
              Contact me
            </a>
            <a
              href='./docs/Resume_UX.pdf'
              target='_blank'
              rel='noopener noreferrer'
              className='rounded-full flex gap-2 items-center bg-grey-05 px-6 py-2 text-[18px] border border-grey-01 hover:border-primary hover:text-primary'
            >
              <Download size={20} />
              Resume
            </a>
          </div>
          <Spacer size='6xl' />
          <div className='animate-blur-in grid grid-cols-2 md:grid-cols-4 gap-x-12 gap-y-12 py-8 border-y-[#ccc] border-y-2'>
            <div className='relative flex flex-col gap-2'>
              <H2 marginBottom='none' weight='medium'>
                80+
              </H2>
              <P className='grow' size='base' marginBottom='none'>
                projects built on the design system I architected
              </P>
            </div>
            <div className='relative flex flex-col gap-2'>
              <H2 marginBottom='none' weight='medium'>
                225K+
              </H2>
              <P className='grow' size='base' marginBottom='none'>
                users on data.undp.org, the platform I lead
              </P>
            </div>
            <div className='relative flex flex-col gap-2'>
              <H2 marginBottom='none' weight='medium'>
                5+
              </H2>
              <P className='grow' size='base' marginBottom='none'>
                enterprise customers migrated to ICEYE Tactical Access within 6
                months
              </P>
            </div>
            <div className='relative flex flex-col gap-2'>
              <H2 marginBottom='none' weight='medium'>
                10+ yrs
              </H2>
              <P className='grow' size='base' marginBottom='none'>
                designing complex tools for expert users
              </P>
            </div>
          </div>
        </div>
      </div>
      <div className='px-6 mx-auto w-full max-w-337'>
        <Spacer size='8xl' />
        <Spacer size='8xl' />
        <P
          className='font-mono shrink-0 text-primary'
          marginBottom='sm'
          size='sm'
        >
          [selected work]
        </P>
        <div className='flex gap-3 items-center'>
          <Terminal className='text-subtle-foreground' />
          <P className='font-mono shrink-0' marginBottom='none' size='xl'>
            Selected product work
            <span className='animate-[blink_1s_step-end_infinite] font-bold'>
              _
            </span>
          </P>
        </div>
        <Spacer size='4xl' />
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-12 gap-y-16'>
          {orderedProjects.map(project => (
            <div
              key={project.projectTitle}
              className='group relative flex flex-col gap-4'
            >
              <LinkOrDiv as={project.link ? 'a' : 'div'} href={project.link}>
                <div className='relative'>
                  <div className='aspect-125/79 w-full rounded-[8px] overflow-hidden'>
                    <img
                      className='aspect-125/79 w-full bg-cover bg-center bg-no-repeat transition-transform duration-500 group-hover:scale-[1.3]'
                      src={project.image}
                      alt='cover'
                    />
                  </div>
                </div>
              </LinkOrDiv>
              <div>
                <a
                  href={project.link}
                  target='_blank'
                  rel='noopener noreferrer'
                >
                  <P
                    marginBottom='none'
                    className='flex font-sans gap-2 items-center group-hover:underline group-hover:underline-offset-4 group-hover:text-primary'
                  >
                    {project.projectTitle} ↗
                  </P>
                  <Spacer size='lg' />
                  <TagsList tags={project.tags} color={project.color} />
                  <div className='text-grey-02 opacity-ghost block'>
                    <Spacer size='lg' />
                    <div>
                      <MarkdownRenderer
                        text={project.description}
                        classNames={{
                          p: 'text-[18px]! leading-[1.5]',
                        }}
                      />
                      <MarkdownRenderer
                        text={`Client: ${project.client}`}
                        classNames={{
                          p: 'text-[16px]! mb-3',
                        }}
                      />
                      <MarkdownRenderer
                        text={`Role: __${project.role}__`}
                        classNames={{
                          p: 'text-[16px]! mb-0',
                        }}
                      />
                    </div>
                  </div>
                </a>
              </div>
            </div>
          ))}
        </div>
        <Spacer size='8xl' />
        <Spacer size='8xl' />
        <P
          className='font-mono shrink-0 text-primary'
          marginBottom='sm'
          size='sm'
        >
          [how i work]
        </P>
        <div className='flex gap-3 items-center'>
          <Terminal className='text-subtle-foreground' />
          <P className='font-mono shrink-0' marginBottom='none' size='xl'>
            From research to release
            <span className='animate-[blink_1s_step-end_infinite] font-bold'>
              _
            </span>
          </P>
        </div>
        <Spacer size='4xl' />
        <div className='animate-blur-in grid grid-cols-2 md:grid-cols-4 gap-x-12 gap-y-12'>
          <div className='relative flex flex-col gap-4'>
            <H5 marginBottom='none' weight='medium'>
              Research with experts
            </H5>
            <P className='grow' size='base' marginBottom='none'>
              Interviews and testing with data engineers, operators and analysts
              to define personas, journeys and the core interaction patterns.
            </P>
          </div>
          <div className='relative flex flex-col gap-4'>
            <H5 marginBottom='none' weight='medium'>
              Structure before screens
            </H5>
            <P className='grow' size='base' marginBottom='none'>
              Information architecture and flows for dense products, so
              complexity stays available without getting in the way.
            </P>
          </div>
          <div className='relative flex flex-col gap-4'>
            <H5 marginBottom='none' weight='medium'>
              Design that ships
            </H5>
            <P className='grow' size='base' marginBottom='none'>
              I prototype and build in React and TypeScript, and review what
              engineers and AI tools produce before it reaches users.
            </P>
          </div>
          <div className='relative flex flex-col gap-4'>
            <H5 marginBottom='none' weight='medium'>
              Systems that scale
            </H5>
            <P className='grow' size='base' marginBottom='none'>
              Design systems and shared standards that keep many teams and
              products consistent.
            </P>
          </div>
        </div>
        <Spacer size='8xl' />
        <Spacer size='8xl' />
        <Link
          to='/data-viz'
          className='w-full p-6 bg-white rounded-xl flex justify-between items-center flex-wrap text-[24px] hover:text-primary'
        >
          Also: charts, dashboards, maps and data stories
          <div className='text-[18px] font-bold'>Data viz work →</div>
        </Link>
      </div>
    </>
  );
}
