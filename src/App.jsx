

function App() {


  return (
    <div className="flex flex-col md:flex-row max-w-5xl mx-auto rounded-2xl overflow-hidden shadow-xl bg-white">
      
      {/* Left Side */}
      <div className="bg-gray-100 md:w-1/3 p-6 flex flex-col items-center text-center">
        <img
          src="profilepic.jpg" // replace with actual image
          alt="Hazel Nilson"
          className="rounded-full w-50 h-50 object-cover mb-4"
        />
        <div className="bg-black text-white p-4 w-full rounded-lg mt-4">
          <h3 className="text-xl font-bold mb-2">Contact</h3>
          <p className="text-sm">8281072932</p>
          <p className="text-sm">hazelnilson.gmail.com</p>
          <p className="text-sm">www.example.com</p>
          <p className="text-sm">Padayattil House CN-58,Angamaly,Ernakulam, Kerala, India, 683572</p>
        </div>
        <div className="mt-6 text-left w-full">
          <h3 className="text-xl font-bold mb-1">Education</h3>
          <p className="text-sm">Bachelor of Technology in Artifical Intelligence and Data Science</p>
          <p className="text-sm">Muthoot Institute of Technology and Science | 2022-2026
             St. Xavier's Public School, Peechanikkadu | 2020-2022
             Don Bosco Central School, Angamaly | 2008-2020
          </p>
        </div>
        <div className="mt-6 text-left w-full">
          <h3 className="text-xl font-bold mb-2">Skills</h3>
          <ul className="list-disc list-inside text-sm">
            <li> Python, R, Java, C, HTML, CSS,  JavaScript</li>
            <li> SQL, MongoDB, PostgreSQL</li>
            <li>Machine Learning, Data Structures</li>
          </ul>
        </div>
      </div>

      <div className="md:w-2/3 p-8">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-2">
          HAZEL NILSON
        </h1>
        <div className="h-1 w-12 bg-black mb-4"></div>
        <p className="text-sm text-gray-700 mb-6">
          I'm a passionate B.Tech student specializing in Artificial Intelligence and Data Science,
          driven by the goal of solving real-world problems through smart, 
          data-driven solutions. With a strong foundation in programming and machine learning, 
          I thrive on continuous learning and love building impactful AI projects that make a difference.
        </p>

        <div className="mb-6">
          <h2 className="text-3xl font-light tracking-widest">
            ENGINEERING <span className="bg-yellow-300 px-1 font-bold">STUDENT</span>
          </h2>
        </div>

        <div>
          <h2 className="text-2xl font-bold mb-4">Projects</h2>

          <div className="mb-4">
            <h3 className="font-bold text-lg">
              Dementia Tracking & Alert System | 2025
            </h3>
            <p className="text-sm font-semibold">Mini Project</p>
            <p className="text-sm text-gray-700">
              Developed a smartband solution for early-stage dementia patients, 
              focused on real-time location tracking and personalized voice-based reminders. 
              Built using Flutter, OpenAI Whisper, PostgreSQL, and Google Maps API, the system enhances 
              patient safety and supports daily routines through geofencing and AI-powered interaction.</p>
          </div>

          <div className="mb-4">
            <h3 className="font-bold text-lg">
              BLOG WEBSITE | 2025
            </h3>
            <p className="text-sm font-semibold">A Simple Blogging Website</p>
            <p className="text-sm text-gray-700">
              Developed a full-stack blogging platform with user authentication and blog management features. The frontend is built using React, while the backend uses Node.js, Express, and MongoDB with JWT for secure login and access control. Users can create, view, and delete blog posts through a clean, responsive interface. Implemented RESTful APIs and middleware to handle authentication and data operations efficiently.
            </p>
          </div>

           <div className="mb-4">
            <h3 className="font-bold text-lg">
              TODO WEBSITE | 2025
            </h3>
            <p className="text-sm font-semibold">A Simple Blogging Website</p>
            <p className="text-sm text-gray-700">
              Built a responsive Todo web application using React for the frontend and Node.js with Express and MongoDB for the backend. Implemented user authentication with JWT to ensure secure access. The app allows users to add, update, and delete tasks, with persistent data storage and real-time updates. Designed intuitive UI and RESTful APIs to deliver a smooth user experience.
            </p>
          </div>

           <div className="mb-4">
            <h3 className="font-bold text-lg">
              Online Voting System | 2024
            </h3>
            <p className="text-sm font-semibold"> DBMS Project</p>
            <p className="text-sm text-gray-700">
              Designed and developed an online voting system to enable secure and user-friendly digital elections.
              The interface was prototyped using Figma, with data management handled via SQLite for lightweight and efficient backend storage.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
