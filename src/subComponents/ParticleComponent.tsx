// @ts-nocheck

import styled from "styled-components";
import { useCallback } from "react";
import ConfigDark from "../config/particlesjs-config.json";
import ConfigLight from "../config/particlesjs-config-light.json";

import Particles, { ParticlesProvider } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

const Box = styled.div`
  position: absolute;
  top: 0;
  right: 0;
  left: 0;
  bottom: 0;
  z-index: 0;
`;

const ParticlesComponent = (props) => {
  const particlesInit = useCallback(async (engine) => {
    await loadSlim(engine);
  }, []);


  return (
    <ParticlesProvider init={particlesInit}>
      <Box>
        <Particles
          id="tsparticles"
          style={{ position: "absolute", top: 0 }}
          options={props.theme === "light" ? ConfigLight : ConfigDark}
        />
      </Box>
    </ParticlesProvider>
  );
};

export default ParticlesComponent;
