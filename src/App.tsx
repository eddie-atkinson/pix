// Import styles of packages that you've installed.
// All packages except `@mantine/hooks` require styles imports
import "@mantine/core/styles.css";

import { Button, MantineProvider, Stack } from "@mantine/core";
import { useState } from "react";

function App() {
  const [message, setMessage] = useState("");

  if ("AmbientLightSensor" in window) {
    const sensor = new AmbientLightSensor();
    sensor.addEventListener("reading", (event) => {
      setMessage(`Illuminance: ${sensor.illuminance}`);
      console.log("Current light level:", sensor.illuminance);
    });
    sensor.addEventListener("error", (event) => {
      setMessage(`Error: ${event.error.message}`);
      console.log(event.error.name, event.error.message);
    });
    sensor.start();
  }

  return (
    <MantineProvider>
      <Stack align="center" justify="center" w={window.innerWidth}>
        <Button>Click me</Button>
        {message}
      </Stack>
    </MantineProvider>
  );
}

export default App;
