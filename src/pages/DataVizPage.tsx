import { H2, H3, Spacer, P, MarkdownRenderer } from '@undp/design-system-react';
import { Mail, Download, ChevronRight, Globe, Terminal } from 'lucide-react';
import { Link } from '@tanstack/react-router';

import { LinkOrDiv } from '@/components/LinkOrDiv';
import { ProjectData, SideProjectData } from '@/ProjectData';
import TagsList from '@/components/TagsList';

export default function DataVizPage() {
  const orderedProjects = ProjectData.filter(d => d.dataVizOrder !== -1).sort(
    (a, b) => a.dataVizOrder - b.dataVizOrder,
  );
  const colorList = [
    'red',
    'orange',
    'blue',
    'green',
    'yellow',
    'cyan',
    'primary',
  ];
  return (
    <>
      <div className='parent relative min-h-screen w-full justify-center flex flex-col'>
        <div className='px-6 max-w-337 mx-auto py-50 w-full'>
          <H2 className='animate-blur-in font-normal'>
            <span className='text-subtle-foreground'>Hello! I'm</span> Mustafa
            Saifee
          </H2>
          <H2 className='animate-blur-in font-normal'>
            Data visualization, from Figma to Code
          </H2>
          <H3 className='animate-blur-in font-normal leading-normal'>
            I design and code charts, dashboards, maps and scrollytelling
            stories that make complex quantitative data clear — for the public,
            for policymakers and for expert operators.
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
              href='./docs/Resume_DV.pdf'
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
                50+
              </H2>
              <P className='grow' size='base' marginBottom='none'>
                UNDP data products built on my React dataviz library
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
                IIB 2019
              </H2>
              <P className='grow' size='base' marginBottom='none'>
                shortlisted, Information is Beautiful Awards (Vr-Viz)
              </P>
            </div>
            <div className='relative flex flex-col gap-2'>
              <H2 marginBottom='none' weight='medium'>
                O'Reilly
              </H2>
              <P className='grow' size='base' marginBottom='none'>
                Vr-Viz featured in Creating Augmented and Virtual Realities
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
            Reports, platforms and tools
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
          [experiments and exploration]
        </P>
        <div className='flex gap-3 items-center'>
          <Terminal className='text-subtle-foreground' />
          <P className='font-mono shrink-0' marginBottom='none' size='xl'>
            Side projects
            <span className='animate-[blink_1s_step-end_infinite] font-bold'>
              _
            </span>
          </P>
        </div>
        <Spacer size='4xl' />
        <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-x-12 gap-y-16'>
          {SideProjectData.map((project, i) => (
            <div
              key={project.projectTitle}
              className='group relative flex flex-col gap-4'
            >
              <LinkOrDiv as={project.link ? 'a' : 'div'} href={project.link}>
                <div className='relative'>
                  <div className='aspect-9/16 w-full rounded-[8px] overflow-hidden'>
                    <img
                      className='aspect-9/16 w-full bg-cover bg-center bg-no-repeat transition-transform duration-500 group-hover:scale-[1.1] lg:group-hover:scale-[1]'
                      src={project.image}
                      alt='cover'
                    />
                  </div>
                  <div className='hidden lg:block absolute inset-0 w-full aspect-9/16 rounded-[8px] overflow-hidden'>
                    <div className='absolute inset-0 w-full aspect-9/16'>
                      <div
                        className={`w-full h-full mask-[url('./imgs/covers/cover-01.svg')] mask-center mask-no-repeat mask-contain -webkit-mask-[url('./imgs/covers/cover-01.svg')] -webkit-mask-center -webkit-mask-no-repeat -webkit-mask-contain scale-0 transition-transform duration-500 group-hover:scale-[2.65]`}
                        style={{
                          backgroundColor: `var(--color-${colorList[i % 7]})`,
                        }}
                      />
                      <div className='text-white absolute inset-0 w-full p-10 scale-0 transition-transform duration-500 group-hover:lg:scale-[1]'>
                        <div className='h-full flex flex-col gap-4'>
                          <div className='grow'>
                            <P className='text-[18px]! md:text-[18px]! xl:text-[20px]! leading-normal'>
                              {project.description}
                            </P>
                            <P className='text-[14px]!' marginBottom='none'>
                              {project.tags.map(tag => (
                                <span key={tag} className='mr-2'>
                                  {tag}
                                </span>
                              ))}
                            </P>
                          </div>
                          <div className='flex'>
                            <P
                              className='text-[16px]! md:text-[16px]! xl:text-[18px]! bg-white font-medium px-6 py-2 rounded-full flex items-center gap-2'
                              marginBottom='none'
                              style={{
                                color: `var(--color-${colorList[i % 7]})`,
                              }}
                            >
                              <Globe size={16} />
                              View project
                              <ChevronRight className='group-hover:animate-[chevronMove_0.5s_ease-out_infinite]' />
                            </P>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className=' bg-black/40 opacity-0 transition-opacity duration-500 group-hover:opacity-100' />
                </div>
              </LinkOrDiv>
              <div>
                <a
                  href={project.link}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='flex gap-2 items-center hover:underline hover:underline-offset-4'
                >
                  <P className='font-sans' marginBottom='none'>
                    {project.projectTitle} ↗
                  </P>
                </a>
                <div className='text-grey-02 opacity-ghost block lg:hidden'>
                  <Spacer size='lg' />
                  <div>
                    <MarkdownRenderer
                      text={project.description}
                      classNames={{
                        p: 'text-[18px]! leading-[1.5]',
                      }}
                    />
                  </div>
                </div>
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
          [toolkit]
        </P>
        <div className='flex gap-3 items-center'>
          <Terminal className='text-subtle-foreground' />
          <P className='font-mono shrink-0' marginBottom='none' size='xl'>
            What I design and build with
            <span className='animate-[blink_1s_step-end_infinite] font-bold'>
              _
            </span>
          </P>
        </div>
        <Spacer size='4xl' />
        <TagsList
          tags={[
            'D3',
            'React + Typescript',
            'Mapbox',
            'Leaflet',
            'Three.js',
            'PowerBI',
            'Tableau',
            'Python (Data analysis and pipeline)',
            'SQL',
            'Figma',
          ]}
          color='grey-02'
        />
        <Spacer size='8xl' />
        <Spacer size='8xl' />
        <Link
          to='/product'
          className='w-full p-6 bg-white rounded-xl flex justify-between items-center flex-wrap text-[24px] hover:text-primary'
        >
          Also: developer tools, cloud consoles and B2B platforms
          <div className='text-[18px] font-bold'>Product & UX work →</div>
        </Link>
      </div>
    </>
  );
}
