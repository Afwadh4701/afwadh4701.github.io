module.exports = {
  name:'Afwadh Vezhapilly Basheer', role:'Robotics and Mechatronics Engineer',
  url:'https://afwadh4701.github.io/', gh:'https://github.com/Afwadh4701',
  linkedin:'https://www.linkedin.com/in/afwadh/', email:'afwadh@gmail.com',
  pdf:'Afwadh_Vezhapilly_Basheer_Robotics_Resume.pdf',
  skills:[
    ['Mobile robotics','ROS Noetic, Gazebo 11, RViz, LiDAR and odometry','I use recorded motion to check how a robot responds to the commands a planner sends.',['rover-navigation','webots']],
    ['Embedded systems','Embedded C, Arduino Uno, PWM, UART and I²C','I connect sensors and motor drivers, then check what the firmware sends to the operator.',['fan-controller']],
    ['Automation and control','Webots, MATLAB, Simulink and Stateflow','I test the transitions between sensing, pickup and motion before combining subsystems.',['letter-sorting','webots']],
    ['Machine vision','Python, OpenCV, Kalman filtering and MATLAB','I work with video, stereo images and object boundaries to estimate motion and shape.',['machine-vision','image-processing']],
    ['Applied machine learning','scikit-learn, XGBoost, NumPy and Pandas','I compare predictions on held-out examples and check where the largest errors occur.',['food-recognition','machine-vision']]
  ],
  roles:[
    ['Dec 2023 – Mar 2024','Web Development & Data Analysis Intern','Tenzotech · Kerala, India','I analysed ColorCubes purchase data in Python, grouped customers by buying patterns and automated product trend reports with Pandas and Seaborn.'],
    ['Jun – Jul 2023','AI & Machine Learning Intern','Strokx Technologies · Trivandrum, India','I implemented linear regression, decision trees and K-nearest neighbours. I helped select features and evaluate classifiers using precision and recall.'],
    ['Jun – Jul 2022','Python Development Intern','Strokx Technologies · Trivandrum, India','I wrote and tested Python scripts for file handling and data processing as part of the development team.']
  ],
  degrees:[
    ['2025 – 2026','MSc Robotics','Heriot-Watt University Dubai · UAE','I completed my dissertation on autonomous navigation and speed regulation on simulated agricultural terrain.'],
    ['2020 – 2024','B.Tech Robotics and Mechatronics','CHRIST University · Bangalore, India','I graduated with a GPA of 9.35/10.'],
    ['Six-month exchange','International exchange programme','THWS · Schweinfurt, Germany','I studied 3D machine vision, deep learning, industrial robot dynamics and production automation.']
  ],
  questions:[
    ['Which planner was faster?', 'On my simulated farm tracks, DWA finished sooner in 23 of 24 conditions. TEB stopped closer to the goal in all 24. You can compare the time and final error for each route in the case study.','rover-navigation','planner(s)?|faster|fastest|dwa|teb|goal error|24 conditions|results'],
    ['How did you track the cup?', 'I used OpenCV to locate the cup in 120 sampled frames. A Kalman filter predicted its next position and corrected the estimate with each detection. In my Python replay, the filtered track had 29.8% less jitter.','machine-vision','cup|track(ing|ed)?|kalman|opencv|machine vision|jitter|computer vision'],
    ['What hardware did you build?', 'I wired a DHT11 sensor and a motor driver to an Arduino Uno. I wrote the firmware and built a Python dashboard that switches the fan between automatic and manual control.','fan-controller','fan|hardware|embedded|microcontrollers?|sensors?|pwm|arduino|dht11|motor|electronics'],
    ['When was TEB faster?', 'TEB finished first on the full sand crossing, S1E11. It was also closer to the goal there. I compared the two planners on the same route each time because the route lengths varied.','rover-navigation','s1e11|exception|when was teb|full sand|which route'],
    ['What happened when the rover slowed down?', 'I used the difference between commanded and measured speed, together with motion roughness, to adjust DWA limits. The diagonal crossing took 84.36 seconds instead of 75.08. I tested the supervisor once in each of three conditions.','rover-navigation','slow(ed|er)?|supervis(or|ed)|speed|velocity|safe(ty)?|slip|roughness'],
    ['What was your dissertation about?', 'I built three farm environments in Gazebo and compared how a simulated four-wheel rover crossed sand and wheel ruts. I then wrote a Python controller to adjust its speed when the wheels lost traction.','rover-navigation','dissertation|thesis|research|rover|navigation|ros1?|gazebo|terrain|sand|jackal|agricultur(e|al)'],
    ['How did you reconstruct depth?', 'I matched features from two camera views and triangulated 3,439 points. I checked the reconstruction by projecting them back into the images. The mean reprojection error was 0.17 pixels.','machine-vision','3d|stereo|reconstruction|depth|triangulation|reprojection'],
    ['How did you check the fan output?', 'I compared the firmware calculation with a reading from the board. At 25 °C, it reported a PWM command of 116 out of 255. That number represents the drive command, not a measured motor speed.','fan-controller','fan output|fan speed|serial|temperature|25 c|uart'],
    ['What did you do on the e-puck team?', 'I helped design the fitness function and expand the sensor inputs for our evolutionary controller. We rewarded forward motion and line tracking and penalised getting too close to obstacles.','webots','e puck|epuck|line follow(ing|er)|fitness|webots|evolutionary|genetic|obstacles?|intelligent robotics'],
    ['How did the gantry sort letters?', 'Our team simulated a three-axis gantry that moved letters from a conveyor to shelves. I refined the Webots model and helped sequence and test the transfer. Our placements were within 1.8 mm of the targets in simulation.','letter-sorting','letters?|sorting|gantry|conveyor|stateflow|cartesian'],
    ['How did you use MATLAB?', 'I traced the 44 points on a cross and reconstructed the outline with Fourier descriptors. With ten coefficients, the root mean square error was 0.017 pixels.','image-processing','matlab|fourier|image processing|wavelets?|boundary|cross|shape'],
    ['How did you predict calories?', 'I built Random Forest and XGBoost models using nutrition labels. Across 69 held-out menu items, XGBoost missed by 22.48 kcal on average. Random Forest had a smaller root mean square error. Our team used photos separately to classify food.','food-recognition','food|calorie(s)?|nutrition|random forest|xgboost|dmml|regression|machine learning|ml'],
    ['Who built the image classifier?', 'Our team compared classifiers across 17 food categories. Ewin Varghese implemented EfficientNetB0, which correctly classified 88.27% of 2,182 test images. I worked on the two calorie regressors.','food-recognition','efficientnet(b0)?|image classifi(er|cation)|food classifi(er|cation)|cnn'],
    ['Where did you study?', 'I completed my MSc in Robotics at Heriot-Watt University Dubai in 2026 and my B.Tech at CHRIST University, with an exchange at THWS in Germany.','#education','study|studied|education|degrees?|graduate(d)?|university|exchange|masters?|msc|gpa|heriot'],
    ['Where have you worked?', 'I interned at Tenzotech in web development and data analysis and at Strokx Technologies in Python and machine learning.','#experience','intern(ship)?s?|experience|worked|employment|jobs?|tenzotech|strokx'],
    ['Which tools do you use?', 'I use Python and Embedded C for control and analysis, ROS and Gazebo for navigation, and MATLAB and Webots for simulation.','#skills','tools?|skills?|software|programming|python|tech stack'],
    ['What languages do you speak?', 'I speak Malayalam natively, fluent English, intermediate Hindi and basic German.','pdf','languages?|speak'],
    ['How do I contact you?', 'I’m based in Dubai, UAE. You can email me or reach me on LinkedIn.','#contact','contact|email|linkedin|location|dubai|based|reach you|hire|available'],
    ['Where is your résumé?', 'My one-page résumé includes my projects, degrees and internships.','pdf','resume|cv'],
    ['Which projects have source code?', 'Six of my seven projects have public repositories. I describe our letter sorting simulation in a separate team case study.','#work','repository|repositories|github|source code|portfolio|projects?|code'],
    ['Tell me about yourself', 'I’m Afwadh, a robotics and mechatronics engineer based in Dubai. I work on how robots sense their surroundings and respond, from a simulated rover crossing soft sand to a fan controller on my workbench.','#about','about you(rself)?|who are you|background|afwadh|hello|hi|robotics|your name|your work']
  ]
};
