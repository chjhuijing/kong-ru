# kong-ru
1: install docker 2: run command 3: download project via github url 4: npm install (ps: install node first) 5: npx cypress open

# The Assignment
- Information about the Gateway Service can be found here:
https://docs.konghq.com/gateway/latest/key-concepts/services.
- Information about deploying the Gateway with Docker can be found here:
https://docs.konghq.com/gateway/latest/install/docker/
- Information about Gateway Configuration (if required) can be found here:
https://docs.konghq.com/gateway/3.8.x/reference/configuration/

You have the freedom to choose your toolchain (Cypress with JS or TS).

# Setup:
- Download the Docker-Compose file
- Navigate to the directory where the docker-compose.yml file is located
- Run docker-compose up -d
- Navigate to http://localhost:8002/ in your browser
- Make sure you can access the Kong Gateway UI (Kong Manager)
- Note that No valid Kong Enterprise license configured pop up on the top of the page is
expected

# Basic test actions:
- Complete the flow to create a new Service from scratch using the UI of the application
- Create any additional entities associated with a Service (e.g., Route)
- 
# Bonus ideas:
- Test Result Reporting
- Continuous integration (run the tests in CI e.g., GitHub Actions)

# Teardown:
- Run docker-compose down to shut down Docker services
  
# How to submit the project
You have one week to complete this, but we don't expect you to spend more than a few days on
it. 

When it's ready, please send your recruiter a link to the source code, preferably in a public
GitHub repository.

Include a README file in your project for local setup and execution. In this, describe your
design considerations, assumptions, and trade-offs made during the exercise.
