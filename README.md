# Playwright Practice - 3 projects

Personal E2E test automation project with **Playwright** and **TypeScript**, built with the layered structure of a large project and practiced on three demo websites.

> Work in progress: the structure and the tests are added mission by mission.

## The three sites

| Site                                                  | Purpose                                                     |
| ----------------------------------------------------- | ----------------------------------------------------------- |
| [Sauce Demo](https://www.saucedemo.com)               | The first tests: login, products and cart                   |
| [Toolshop](https://practicesoftwaretesting.com)       | Full flows, fixtures, session, network and two environments |
| [Automation Exercise](https://automationexercise.com) | The final challenge: automating a case from scratch         |

All three are public practice sites and are not part of this project.

## Structure

Each site is a complete project with its own layers. Whatever is shared by all three lives in `utils/`.

```
src/
  1-Sauce-Demo/
    pages/<screen>/         data, page and steps for each screen
    components/             pieces reused across several screens
    fixtures/               hands ready-made steps to the tests
  2-Toolshop/               same
  3-Automation-Exercise/    same
  utils/                    timeouts and configuration, shared by all three
tests/
  1-Sauce-Demo/<screen>/    the tests for each site
  2-Toolshop/
  3-Automation-Exercise/
  playground/               scratch tests
```

| Layer     | What it does                                         |
| --------- | ---------------------------------------------------- |
| **data**  | Selectors and texts. No logic                        |
| **page**  | Single actions. The only layer that touches the page |
| **steps** | Flows that combine actions                           |
| **test**  | Calls the steps and checks the result                |

## How to run it

Requires Node.js 24 or higher.

```bash
npm install
npx playwright install
cp .env.example .env
npx playwright test
```

The `.env` file holds the address of each site. The example works as it is.

## Progress

- [x] The workshop: configuration, structure and example test passing
- [x] Sauce Demo: successful login
- [ ] Sauce Demo: failed login
- [ ] Toolshop: end-to-end flow, fixtures and saved session
- [ ] Toolshop: tags, two environments, network and continuous integration
- [ ] Automation Exercise: final challenge
