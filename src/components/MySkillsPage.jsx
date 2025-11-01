import React from 'react'
import styled, { ThemeProvider } from 'styled-components'
import { lightTheme } from './Themes';
import { Design, Develope } from './AllSvgs';

import LogoComponent from '../subComponents/LogoComponent';
import SocialIcons from '../subComponents/SocialIcons';
import PowerButton from '../subComponents/PowerButton';
import ParticleComponent from '../subComponents/ParticleComponent';
import BigTitle from '../subComponents/BigTitlte'

const Box = styled.div`
  background-color: ${props => props.theme.body};
  width: 100vw;
  height: 100vh;
  position: relative;
  display: flex;
  justify-content: space-evenly;
  align-items: center;
`

const Main = styled.div`
  border: 2px solid ${props => props.theme.text};
  color: ${props => props.theme.text};
  background-color: ${props => props.theme.body};
  padding: 2rem;
  width: 30vw;
  height: 70vh;
  z-index: 3;
  line-height: 1.5;
  cursor: pointer;
  font-family: 'Ubuntu Mono', monospace;
  display: flex;
  flex-direction: column;
  justify-content: space-between;

  &:hover {
    color: ${props => props.theme.body};
    background-color: ${props => props.theme.text};
  }
`

const Title = styled.h2`
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: calc(1em + 1vw);

  ${Main}:hover & {
    & > * {
      fill: ${props => props.theme.body};
    }
  }

  & > *:first-child {
    margin-right: 1rem;
  }
`

const Description = styled.div`
  color: ${props => props.theme.text};
  font-size: calc(0.6em + 1vw);
  padding: 0.5rem 0;

  ${Main}:hover & {
    color: ${props => props.theme.body};
  }

  strong {
    margin-bottom: 1rem;
    text-transform: uppercase;
  }

  ul, p {
    margin-left: 2rem;
  }
`

const MySkillsPage = () => {
  return (
    <ThemeProvider theme={lightTheme}>
      <Box>
        <LogoComponent theme='light' />
        <SocialIcons theme='light' />
        <PowerButton />
        <ParticleComponent theme='light' />

        {/* DESIGN SECTION */}
        <Main>
          <Title>
            <Design width={40} height={40} /> UI/UX Designer
          </Title>
          <Description>
            I focus on creating intuitive, clean, and minimal interfaces that enhance user experience and reflect product purpose.
          </Description>
          <Description>
            <strong>Areas I Design</strong>
            <ul>
              <li>Web Applications</li>
              <li>Dashboards & Internal Tools</li>
              <li>Component Libraries</li>
            </ul>
          </Description>
          <Description>
            <strong>Tools</strong>
            <ul>
              <li>Figma</li>
              <li>Adobe XD</li>
              <li>Pen & Paper (for wireframes)</li>
            </ul>
          </Description>
        </Main>

        {/* DEVELOPMENT SECTION */}
        <Main>
          <Title>
            <Develope width={40} height={40} /> Frontend Developer
          </Title>
          <Description>
            I build scalable, maintainable front-end systems using modern JavaScript frameworks and efficient data-driven architectures.
          </Description>
          <Description>
            <strong>Skills</strong>
            <p>
              React, GraphQL, Apollo Client, JavaScript (ES6+), TypeScript, HTML5, CSS3, Day.js, Redux, Styled Components, Tailwind, Sass.
            </p>
            <p>
              .NET (C#), REST APIs, Elasticsearch integration, Bryntum Gantt & SchedulerPro customization.
            </p>
          </Description>
          <Description>
            <strong>Tools</strong>
            <p>
              VS Code, GitHub, Postman, Chrome DevTools, npm, yarn.
            </p>
          </Description>
        </Main>

        <BigTitle text="SKILLS" top="80%" right="30%" />
      </Box>
    </ThemeProvider>
  )
}

export default MySkillsPage
