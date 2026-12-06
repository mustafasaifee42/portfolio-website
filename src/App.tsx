import { MarkdownRenderer } from '@undp/design-system-react/MarkdownRenderer';
import { Spacer } from '@undp/design-system-react/Spacer';
import { H2, H3, P } from '@undp/design-system-react/Typography';
import { ChevronRight, Download, Globe, Mail, Terminal } from 'lucide-react';
import ReactGA from 'react-ga4';
import { Link } from '@tanstack/react-router';

import { LinkOrDiv } from './components/LinkOrDiv';
import LogoTicker from './components/LogoTicker';
import TagsList from './components/TagsList';
import { ProjectData, SideProjectData } from './ProjectData';

ReactGA.initialize('G-F8KVV42796');

function App() {
  const params = new URLSearchParams(window.location.search);
  const order = params.get('o');

  const orderArray = order
    ? [
        ...new Set(
          order
            .toLowerCase()
            .split('')
            .filter(char => char >= 'a' && char <= 'z')
            .map(char => char.charCodeAt(0) - 97),
        ),
      ]
    : [...Array(ProjectData.length).keys()];
  const orderedProjects = orderArray
    .map(i => (i < ProjectData.length ? ProjectData[i] : null))
    .filter(d => d !== null);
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
            Designer + engineer for complex data products.
          </H2>
          <H3 className='animate-blur-in font-normal leading-normal'>
            10+ years designing and building tools that make dense, technical
            data usable — for data engineers at Aiven, satellite operators at
            ICEYE, and 225K+ users of UNDP's global data platform. Based in
            Helsinki.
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
              href='./docs/Resume.pdf'
              target='_blank'
              rel='noopener noreferrer'
              className='rounded-full flex gap-2 items-center bg-grey-05 px-6 py-2 text-[18px] border border-grey-01 hover:border-primary hover:text-primary'
            >
              <Download size={20} />
              Resume
            </a>
          </div>
          <Spacer size='7xl' />
          <P
            className='animate-blur-in font-normal! text-[18px]!'
            marginBottom='none'
          >
            Designed and developed for
          </P>
          <LogoTicker
            logos={[
              {
                logo: './imgs/undp-logo.png',
                helpText: 'United Nations Development Programme',
              },
              {
                logo: './imgs/iceye-logo.png',
                helpText: 'ICEYE (Satellite & SAR Data)',
              },
              {
                logo: './imgs/aiven-logo.png',
                helpText: 'Aiven (Data Infrastructure Platform)',
              },
              {
                logo: './imgs/nordea-logo.png',
                helpText: 'Nordea (Banking & Financial Services)',
              },
              {
                logo: './imgs/vr-logo.png',
                helpText: 'VR Group (Finnish Railways)',
              },
              {
                logo: './imgs/fortum-logo.png',
                helpText: 'Fortum (Energy Company)',
              },
              {
                logo: './imgs/fingrid-logo.png',
                helpText: 'Fingrid (Electricity Transmission Operator)',
              },
              {
                logo: './imgs/macgregor-logo.png',
                helpText: 'MacGregor (Cargo & Load Handling Solutions)',
              },
            ]}
          />
        </div>
      </div>
      <div className='px-6 mx-auto w-full max-w-337'>
        <P
          className='font-mono shrink-0 text-primary'
          marginBottom='sm'
          size='sm'
        >
          [what i do]
        </P>
        <div className='flex gap-3 items-center'>
          <Terminal className='text-subtle-foreground' />
          <P className='font-mono shrink-0' marginBottom='none' size='xl'>
            Two crafts, one practice
            <span className='animate-[blink_1s_step-end_infinite] font-bold'>
              _
            </span>
          </P>
        </div>
        <Spacer size='4xl' />
        <div className='grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-16'>
          <Link
            to='/product'
            className='group relative flex flex-col gap-4 p-6 bg-white rounded-xs'
          >
            <P
              className='font-mono shrink-0 text-content-tertiary'
              marginBottom='sm'
              size='sm'
            >
              /product
            </P>
            <P
              className='font-sans flex gap-2 items-center hover:underline hover:underline-offset-4 group-hover:underline group-hover:underline-offset-4'
              marginBottom='none'
            >
              Product and UX ↗
            </P>
            <P className='text:[18px]! md:text-[18px]! grow'>
              Developer tools, cloud consoles and B2B platforms for expert users
              — from research and information architecture to shipped UI.
            </P>
            <TagsList
              tags={[
                'Aiven for Clickhouse',
                'ICEYE Tactical Access',
                'Design System',
              ]}
              color='grey-03'
            />
          </Link>
          <Link
            to='/data-viz'
            className='group relative flex flex-col gap-4 p-6 bg-white rounded-xs'
          >
            <P
              className='font-mono shrink-0 text-content-tertiary'
              marginBottom='sm'
              size='sm'
            >
              /data-viz
            </P>
            <P
              className='font-sans flex gap-2 items-center hover:underline hover:underline-offset-4 group-hover:underline group-hover:underline-offset-4'
              marginBottom='none'
            >
              Data visualization ↗
            </P>
            <P className='text:[18px]! md:text-[18px]! grow'>
              Charts, dashboards, maps and data stories — designed and coded end
              to end, from Figma to code.
            </P>
            <TagsList
              tags={['SDG 16 report', 'UNDP dataviz library', 'VR Ohjus']}
              color='grey-03'
            />
          </Link>
        </div>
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
            Where product and data meet
            <span className='animate-[blink_1s_step-end_infinite] font-bold'>
              _
            </span>
          </P>
        </div>
        <Spacer size='4xl' />
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-12 gap-y-16'>
          {orderedProjects
            .filter(d => d.featured)
            .sort((a, b) => (a.featuredOrder || 0) - (b.featuredOrder || 0))
            .map(project => (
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
        <Spacer size='6xl' />
        <div className='flex gap-6 justify-center flex-wrap'>
          <Link
            to='/product'
            className='rounded-full flex gap-2 items-center bg-white px-6 py-2 text-[18px] border border-primary text-primary hover:bg-primary hover:text-white'
          >
            All product work →
          </Link>
          <Link
            to='/data-viz'
            className='rounded-full flex gap-2 items-center bg-white px-6 py-2 text-[18px] border border-primary text-primary hover:bg-primary hover:text-white'
          >
            All data viz work →
          </Link>
        </div>
        <Spacer size='8xl' />
        <Spacer size='8xl' />
        <P
          className='font-mono shrink-0 text-primary'
          marginBottom='sm'
          size='sm'
        >
          [ how I work ]
        </P>
        <div className='flex gap-3 items-center'>
          <Terminal className='text-subtle-foreground' />
          <P className='font-mono shrink-0' marginBottom='none' size='xl'>
            Close to users, close to code
            <span className='animate-[blink_1s_step-end_infinite] font-bold'>
              _
            </span>
          </P>
        </div>
        <Spacer size='4xl' />
        <div className='grid grid-cols-1 md:grid-cols-3 gap-x-12 gap-y-12'>
          <div className='relative flex flex-col gap-4'>
            <P
              className='font-sans flex gap-2 items-center'
              marginBottom='none'
              weight='medium'
            >
              Research to code
            </P>
            <P className='text:[18px]! md:text-[18px]! grow'>
              Research, information architecture, interaction design and
              front-end in React and TypeScript — I take products end to end and
              ship what I design.
            </P>
          </div>
          <div className='relative flex flex-col gap-4'>
            <P
              className='font-sans flex gap-2 items-center'
              marginBottom='none'
              weight='medium'
            >
              Systems, not screens
            </P>
            <P className='text:[18px]! md:text-[18px]! grow'>
              I built UNDP's design system and dataviz library, now used across
              80+ projects.
            </P>
          </div>
          <div className='relative flex flex-col gap-4'>
            <P
              className='font-sans flex gap-2 items-center'
              marginBottom='none'
              weight='medium'
            >
              Close to the experts
            </P>
            <P className='text:[18px]! md:text-[18px]! grow'>
              Data engineers, statisticians, satellite operators, rail
              dispatchers — I design with the people who know the domain.
            </P>
          </div>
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
      </div>
    </>
  );
}

export default App;
