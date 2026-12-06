# CS208 Full Stack Final Project

- Name: Matthew England
- GitHub: https://github.com/matthewengland06/14.01---Final-Project
- Term: Fall 2026

## Project Description

This is a full-stack application for CS208 Lab 12, built with node.js, and uses Express for the backend and MariaDB/MySQL for the database. This web application allows users to view a website for a donut shop. It includes 5 different webpages: A landing page, a menu page, an about page, a comments page, and a contact page. The comments page has a functional comment system with pagination and timestamps.

## Install the Database

To set up the database, run the `install_db.sh` script in the setup_scripts
directory. This script will install MariaDB and start the server running. You
only need to run this script once per Codespace.

```bash
./setup_scripts/install_db.sh
```

## Create the Database Tables

Create the initial tables by running the following command:

```bash
sudo mysql -u root -p < ./setup_scripts/create_restaurantdb.sql
```

## Install Dependencies

Install the required dependencies using npm:

```bash
npm install
```

## Run the Application

Start the application using the following command:

```bash
npm start
```

## Access the Application

On Codespaces, you can access the application by forwarding port 3000. Open the
forwarded port in your browser to view the application.

## Design Decisions

One of the design decisions I made was to put an h1 element at the top of every page
with the dark green color specified in the brand guidelines. Then, I put the logo of the donut store
in the right corner of it. I made this decision because I wanted to include the brand color in every page 
while also making the body text be readable over the seasalt color background. Another design decision I
made was to make the landing page be completely filled with the logo of the donut store, then the user scrolls
down to view images and links to the other pages. I've seen many restaurant pages do this, and I think it's a good
way to introduce the user to the brand and reduce too much being on the screen at once. Finally, I also decided to 
create a separate contact page for the website. Although not specified by the instructions, basically every website has
some sort of separate page with their phone number, email, location, etc. that's concise and easy to find.

## Edge Cases

What happens if the server API is unreachable? 
If there's an error with the database, the comment system won't work and it'll instead give the message "We couldn't load comments right now. Please try again in a few minutes." Everything else still works. 
What happens if the user tries to submit only whitespace? 
The user will be able to click submit, but no comment will be posted. 
What happens if a user submits extremely long input?
The user is limited to 100 characters in the name field and 500 characters in the comment field. They won't be able put anything
beyond that.
What happens if the user rapidly double-clicks the submit button?
The submit button becomes disabled for a short time after it is clicked once, so a user would be unable to double click it.

## Learning and Challenges

One of the challenges I faced was trying to make the green headers fully reach the edges of the pages. There would always be a gap of
whitespace, and it didn't look good. I tried setting the background on h1 and adding overflow-x: hidden to the body tag, but that didn't
work. I looked online and was able to use calc(50% - 50vw) to fix it. Another challenge I faced was showing the timestamp on the comments. I realized I had to first get the time in ms, then divide it by 1000 to get seconds. Then I check if it was more than a year by dividing it by 31536000 and if it was more than one, it would display ...years ago. I did the same thing for months, days, hours and minutes ago.


## Citations

https://www.w3schools.com/howto/howto_css_hero_image.asp
https://cloudfour.com/thinks/breaking-out-with-viewport-units-and-calc/

I used assistance from Gemini for help with errors and logic.
