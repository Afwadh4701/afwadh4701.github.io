const projects = [
  [
    "ros",
    "Agricultural rover navigation",
    "Robotics",
    "MSc dissertation",
    "ROS Noetic · Gazebo · Python",
    "I tested two local planners across 24 conditions in simulated agricultural terrain.",
    "On soft sand, a wheel can turn faster than the rover moves. I wanted to know whether slowing down when those speeds diverged would change how the rover crossed a rut.",
    "I built three Gazebo environments. I integrated Navfn with DWA and TEB, then wrote a Python supervisor to adjust DWA’s speed and acceleration limits using a slip proxy and motion roughness. The planner continued to choose the route.",
    "DWA finished sooner on average in 23 of 24 conditions. TEB stopped closer to the goal in all 24. On the diagonal crossing, supervision reduced mean measured speed by 11.7% and added 9.28 seconds. Mean risk fell in two of the three supervised runs.",
    "Supervisor code",
    "blob/main/scripts/safety_velocity_supervisor.py",
    "Jackal ROS1 RViz LiDAR odometry rosbag move_base dynamic_reconfigure velocity navigation terrain safety"
  ],
  [
    "mv",
    "Machine vision for robotics",
    "Vision",
    "Machine vision",
    "OpenCV · Python · MATLAB",
    "I tracked a red cup and measured how much a Kalman filter smoothed its path.",
    "A crease in the fabric sometimes looked like part of the cup to the colour detector. I filmed the cup to find out how the tracker behaved when it moved and stopped.",
    "I tightened the colour range and compared centre measurements with filtered estimates in a Python replay. In a separate stereo experiment, I triangulated 3,439 matches from two calibrated views.",
    "Jitter fell by 29.8% in the replay. The filter briefly overshot the cup when it stopped. The video has no reference track, so it measures smoothness only. Mean reprojection error in the stereo experiment was 0.17 pixels.",
    "Tracking code",
    "blob/main/python/track.py",
    "computer vision camera calibration 3D stereo robot tracking Kalman filter image processing DenseNet"
  ],
  [
    "fan",
    "Temperature-controlled fan",
    "Embedded systems",
    "Hardware prototype",
    "Embedded C · ATmega328P · Python",
    "I built a sensor-controlled fan with a desktop dashboard and manual override.",
    "I wanted the controller to respond to room temperature on its own and still let an operator set the fan output from a computer.",
    "I wired the DHT11, LCD and L293D driver to an Arduino Uno. The firmware controls the motor through PWM. My Tkinter dashboard reads data over UART, plots it and exports the session.",
    "At the default thresholds, the command starts at 100 out of 255 at 24 °C and reaches full output at 30 °C. The board reports the PWM command. Measuring actual motor speed would require a rotation sensor.",
    "Watch demo",
    "https://youtu.be/PRpInFFTKfk",
    "electronics control sensors Embedded C Tkinter UART I2C GUI LCD Arduino DHT11 PWM motor"
  ],
  [
    "ir",
    "E-puck robot controllers",
    "Robotics",
    "Intelligent robotics · Team project",
    "Webots · Python · Genetic algorithms",
    "Our team compared rule-based navigation with evolutionary control in simulation.",
    "Our e-puck needed to leave a line, move around an obstacle and find the line again. We also investigated how a neural controller could learn from sensor readings.",
    "My focus was the evolutionary controller’s fitness functions and sensory inputs. We used three ground sensors and eight proximity sensors to generate the two wheel commands. We shared the implementation and presentation.",
    "In a 60-second recording, the rule-based controller returned to line following at 22.048 and 48.320 seconds. The evolutionary controller learned a left-turn bias that led to a collision in a different layout.",
    "Fitness function",
    "blob/main/evolutionary-control/controllers/epuck_starter/fitness.py",
    "epuck sensor line following neural network machine learning light following collision obstacle BBR"
  ],
  [
    "ip",
    "Image processing in MATLAB",
    "Vision",
    "Image processing",
    "MATLAB · Fourier descriptors",
    "I tested how much boundary information a recognisable shape needs.",
    "How far can a shape be simplified before its corners disappear? I traced 44 points on the outline of a cross.",
    "I transformed the boundary, retained the largest Fourier coefficients and compared the reconstructed points with the original. I also tested image compression, restoration and skeleton extraction.",
    "Two coefficients gave a near circle. Four brought back the arms. With ten, the root mean square displacement between corresponding points fell to 0.017 pixels.",
    "Fourier code",
    "blob/main/transforms/fourier_boundary.m",
    "computer vision image processing Fourier transform skeleton extraction restoration edge detection"
  ],
  [
    "sort",
    "Letter sorting gantry",
    "Robotics",
    "Automation · Team project",
    "Webots · MATLAB · Simulink · Stateflow",
    "We coordinated a conveyor and three-axis Cartesian gantry to sort letters.",
    "The conveyor had to position each envelope for reading and pickup. A failed reading needed its own handling sequence.",
    "I contributed to the Webots model, MATLAB control logic, Stateflow sequencing and integration tests. We coordinated the conveyor and three linear axes to transfer letters to the correct shelf.",
    "The team validated final placement within 1.8 mm in simulation. The system sorts by surname initial and routes unclassified letters to a separate bin after retrying.",
    "",
    "",
    "robot mechanical systems PPP Cartesian robotics industrial automation OCR machine control conveyor system integration"
  ],
  [
    "food",
    "Food recognition and calorie prediction",
    "Machine learning",
    "Data mining · Team project",
    "TensorFlow · scikit-learn · Python",
    "We identified food in photos and estimated calories from nutritional information.",
    "We separated two questions. Which type of food is in a photo, and how well can nutrition data predict calories?",
    "I worked on random forest and XGBoost regression over 456 fast-food records and an EfficientNetB0 model for 17 image classes. We used separate evaluation measures for each task.",
    "EfficientNetB0 reached 88.27% classification accuracy. The random forest achieved an R² of 0.980 for calorie prediction, compared with 0.949 for XGBoost.",
    "",
    "",
    "DMML data science AI CNN deep learning classification prediction regression pandas numpy EfficientNetB0 random forest TensorFlow"
  ]
];
const skillGroups = [
  [
    "Robotics",
    [
      "ROS Noetic",
      "I integrated move_base, Navfn, DWA and TEB and used rosbag to compare navigation runs.",
      "ros"
    ],
    [
      "Gazebo",
      "I built three agricultural scenarios with soft sand, uneven ground and wheel ruts.",
      "ros"
    ],
    [
      "Webots",
      "I worked on the e-puck’s fitness functions and the conveyor simulation for the sorting gantry.",
      "ir",
      "sort"
    ],
    [
      "Stateflow",
      "I helped sequence letter reading, conveyor movement and gantry pickup.",
      "sort"
    ]
  ],
  [
    "Vision and data",
    [
      "OpenCV",
      "I used a colour mask and a Kalman filter to follow a red cup across a table.",
      "mv"
    ],
    [
      "MATLAB",
      "I reconstructed outlines with Fourier descriptors and worked on camera calibration and tracking.",
      "ip",
      "mv",
      "sort"
    ],
    [
      "TensorFlow",
      "I worked on a team classifier that distinguished 17 categories of food images.",
      "food"
    ],
    [
      "scikit-learn",
      "I evaluated calorie prediction models on 456 fast-food nutrition records.",
      "food"
    ]
  ],
  [
    "Programming and hardware",
    [
      "Python",
      "I wrote the speed supervisor, tracked the cup and built the desktop fan dashboard.",
      "ros",
      "mv",
      "fan",
      "ir",
      "food"
    ],
    [
      "Embedded C",
      "I implemented the fan controller’s threshold logic, PWM output and serial commands.",
      "fan"
    ],
    [
      "Sensors",
      "I used ground and proximity sensors for robot control and a DHT11 to measure room conditions.",
      "ir",
      "fan"
    ],
    [
      "UART and PWM",
      "I sent readings over a 9,600-baud serial connection and varied motor output with pulse-width modulation.",
      "fan"
    ]
  ]
];
const repositories = {"profile":"Afwadh4701","ros":"agricultural-robot-navigation-ros","ir":"webots-epuck-controllers","fan":"temperature-controlled-fan-system","ip":"matlab-image-processing","mv":"robotic-machine-vision"};
