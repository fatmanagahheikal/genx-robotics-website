# GenX Robotics Website

An Arabic website for children's robotics courses (ages 10 to 18), with a robot to drive, a game to play and a friendly sign-up form.

**[Open the live demo](https://fatmanagahheikal.github.io/genx-robotics-website/)** · [Play robot sumo](https://fatmanagahheikal.github.io/genx-robotics-website/sumo.html)

![Home page with a robot following a track, a countdown and course buttons](docs/images/home.png)

**Built with:** HTML · CSS · JavaScript · SVG · Canvas · Google Apps Script. No frameworks and no build step.

## Play with it

| Line-following robot | Robot sumo game |
|:---:|:---:|
| ![Animated robot following a black line](docs/images/track.gif) | ![Animated sumo match between two robots](docs/images/sumo.gif) |
| Change the speed, and the robot starts to wobble when it goes too fast | Push the orange robot out of the ring; it plays by itself |

The orange robot behaves like a real sumo robot. It searches with a distance sensor, attacks when it sees you, and backs away when its floor sensor finds the white edge.

## Sign-up in three steps

| 1. The child | 2. The parent |
|:---:|:---:|
| ![Step 1: child details, with the matching course shown for the child's age](docs/images/register-1.png) | ![Step 2: parent contact details](docs/images/register-2.png) |
| **3. The course** | **Done** |
| ![Step 3: choosing a course and other preferences](docs/images/register-3.png) | ![Confirmation with a trophy](docs/images/register-4.png) |

- A small robot drives along the line as the parent completes each step.
- The child's age suggests the right course.
- Arabic and English digits both work in phone numbers.
- Each registration is saved to a Google Sheet, with a copy by e-mail. If that fails, the parent can send the same details by WhatsApp.

## Full tour

**Courses and competition games**

![Courses available now, courses coming soon, and the list of competition games](docs/images/courses.png)

**Eight levels, like a game**

![Eight course levels ending with a trophy](docs/images/levels.png)

**Questions and contact**

![Frequently asked questions and two WhatsApp buttons with hidden numbers](docs/images/faq.png)

**Robot sumo explained**

![Rules of robot sumo, ring size and weight classes](docs/images/sumo-rules.png)

**On a phone**

![Home page, registration and game on a phone screen](docs/images/mobile.png)

## Run it

Use the [live demo](https://fatmanagahheikal.github.io/genx-robotics-website/), or open `index.html` in a browser. The fonts need an internet connection.

| File | Contents |
|---|---|
| `index.html` | Home page: courses, levels, questions and countdown |
| `register.html` | Three-step registration form |
| `sumo.html` | Robot sumo game and rules |
| `tools/google_sheet.gs` | Script that saves registrations to a Google Sheet |

## About this copy

Phone numbers, e-mail addresses and the link to the registration sheet have been removed. The form runs in demo mode, so nothing you type is sent anywhere.

## Author

**Fatma Heikal**. I developed the website, the game and the registration system.

**LinkedIn:** [Fatma Heikal](https://www.linkedin.com/in/fatma-heikal-029b90203)

**Contact:** [fatmaheikal777@gmail.com](mailto:fatmaheikal777@gmail.com)
