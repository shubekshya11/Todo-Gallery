This is a simple Todo application built using React and React Router. The app allows users to create, view, edit, and delete todos, along with uploading an image for each todo. Since there is no backend, all data is stored in the browser using localStorage. Bootstrap is used to handle basic styling and layout.

## Features
View all todos in a clean list with status labels and image previews.

Create a new todo with title, optional description, status, and image upload.

Edit existing todos with prefilled values and update the image if needed.

Mark todos as pending or completed.

Delete todos with a confirmation prompt.

Basic loading indicators and error messages for better user experience.

## Tech Used
React, React Router
Bootstrap 5 for styling
LocalStorage for mock persistence

## Setup
1) Install dependencies  
npm install

2) Run the dev server  
npm run dev

## Application Structure & Approach

The application is divided into pages, components, and services for better code organization.

React Router is used to manage different pages:

/todos – displays the todo list

/todos/create – form to create a new todo

/todos/:id/edit – form to edit an existing todo

Todo data is stored in localStorage to simulate backend behavior.

Images are validated (file type and size limit) and stored as base64 strings so they can be displayed without a server.