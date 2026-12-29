// Editorial source for the project index, detail pages and project search.
const projects = [
  {
    slug: 'rover-navigation', title: 'Agricultural rover navigation', category: 'Robotics',
    context: 'MSc dissertation · Gazebo simulation', icon: 'rover',
    repo: 'agricultural-robot-navigation-ros',
    tools: 'ROS Noetic · Gazebo 11 · Python',
    lead: 'Which planner finishes first, and which stops closest to the goal? I tested both on a simulated farm track.',
    contribution: 'I built three Gazebo worlds and added a controller that slows the rover when the ground disrupts its motion.',
    finding: 'DWA finished sooner in 23 of 24 conditions. TEB stopped closer in all 24.',
    search: 'dwa teb velocity LiDAR supervisor navfn rviz odometry Jackal autonomous ros1 safety sand slip',
    problem: 'A short crossing can still end with the rover too far from its target. I wanted to measure the time and the final miss separately, especially where loose sand and shallow ruts made the wheels harder to control.',
    method: [
      ['One route, two planners', 'I used a four-wheel Jackal model with ROS move_base. Navfn planned the global route. I switched the local planner between the Dynamic Window Approach (DWA) and the Timed Elastic Band (TEB) to choose the motion commands.'],
      ['Three simulated environments', 'I started with a baseline farm lane, added uneven terrain and then tested a noisier world with a low-friction sand patch and scattered ruts. I recorded runs with rosbag and checked the route in RViz.'],
      ['A separate speed controller', 'My Python monitor compared commanded speed with odometry as a proxy for wheel slip. It combined speed mismatch and roughness with weights of 65% and 35%. The supervisor used dynamic_reconfigure to adjust DWA speed and acceleration limits while the planner kept control of the route.']
    ],
    result: 'TEB also finished first on the full sand crossing, S1E11. That route was shorter than the long lane tests. I compare planners within each condition because route lengths and repeat counts vary.',
    limitation: 'I ran one supervised trial for each of three selected conditions. The rover slowed in all three, but mean risk rose slightly in the higher-speed trial. These simulations cannot establish field safety.',
    next: 'I would repeat the supervised runs and compare the slip proxy with an independent ground-speed measurement.',
    media: [
      ['Track layout','terrain.svg','Plan of the third simulation world. The short marks inside the 15 m sand patch show ten shallow ruts. The thin parallel lines mark the irrigation boundaries.'],
      ['Speed','supervisor_odom_speed_comparison.png','Mean odometry speed decreased on all three supervised crossings.'],
      ['Duration','supervisor_duration_comparison.png','On the diagonal route, the crossing took 84.36 s with the supervisor and 75.08 s without it.'],
      ['Risk','supervisor_mean_risk_comparison.png','Mean risk fell on the normal and diagonal runs. It rose from 0.1046 to 0.1069 on the higher-speed run.'],
      ['Roughness','supervisor_mean_roughness_comparison.png','The original comparison shows how much the rover’s motion varied on each crossing.']
    ],
    links: [['Method','docs/METHODOLOGY.md'],['Simulation setup','docs/REPRODUCIBILITY.md'],['Velocity supervisor','scripts/safety_velocity_supervisor.py'],['Supervisor results','analysis/safety_supervisor/scenario3_dwa_baseline_vs_supervisor_comparison.md'],['All experiment tables','tree:analysis']]
  },
  {
    slug:'machine-vision',title:'Tracking a moving cup',category:'Vision',icon:'vision',
    context:'Machine vision · Recorded video',repo:'robotic-machine-vision',
    tools:'Python · OpenCV · MATLAB',
    lead:'Can a camera follow a red cup across a patterned table without mistaking the fabric for its target?',
    contribution:'I isolated the cup by colour and compared the raw positions with a Kalman filter’s estimates.',
    finding:'The filtered track had 29.8% less jitter in the Python replay.',
    search:'stereo camera calibration triangulation pet breeds DenseNet BoVW 3D computer vision CNN',
    problem:'A fold in the tablecloth sometimes looked like the cup to the detector. A noisy position estimate would make a robot respond to motion that never happened.',
    method:[
      ['Find candidate regions','I narrowed the colour mask in HSV space and used the size and shape of connected regions to reject background reflections.'],
      ['Follow the motion','I sampled 120 frames from the recording. The Kalman filter predicted the next centre position and corrected it with each detection. I measured jitter from the changes in frame-to-frame displacement.'],
      ['Recover depth from two views','In a separate stereo experiment I triangulated 3,439 matched points and projected them back onto the camera images. The mean reprojection error was 0.17 pixels. This checks image alignment. Small disparities can still give uncertain depths.']
    ],
    result:'Jitter dropped from 0.5901 to 0.4141 pixels. When the cup stopped, the filter briefly predicted motion beyond the final position. The MATLAB run used a different detector and measured a 51.0% reduction within that run.',
    limitation:'I have no labelled reference path for the cup. A smoother estimate can still miss the true position. My separate phone calibration produced a mean error of 37.70 pixels and would need more checkerboard views before use for positioning.',
    next:'I would label the frames around each stop to measure overshoot and recovery time.',
    note:['Object recognition','On the separate 37-breed test, DenseNet-121 reached 89.78% accuracy. The augmented run reached 85.42% and the ORB visual vocabulary with gradient boosting reached 7.33%.'],
    media:[['Recording','Robot.mp4','In this silent 18-second clip, the cup moves across patterned fabric and stops. The tracker uses the red region to locate the cup.'],['Track comparison','trajectory.png','The measured centre and filtered path diverge just after the cup stops. This plot comes from the Python replay.']],
    links:[['Tracking code','python/track.py'],['Stereo pipeline','python/reconstruct.py'],['Recognition experiments','python/README.md'],['MATLAB experiments','matlab/README.md'],['Original recording','Robot.mp4']]
  },
  {
    slug:'fan-controller',title:'Temperature-controlled fan',category:'Embedded',icon:'fan',
    context:'Embedded systems · Hardware prototype',repo:'temperature-controlled-fan-system',
    tools:'Embedded C · ATmega328P · Tkinter',
    lead:'I wanted a fan that responds to room temperature and still lets an operator take control from a laptop.',
    contribution:'I wired the sensor, display and motor driver, wrote the firmware and built the Python dashboard.',
    finding:'At 25 °C, the board reported a PWM command of 116 out of 255.',
    search:'arduino uno motor driver DHT11 LCD embedded systems manual UART Python i2c',
    problem:'The fan needed to work on its own while giving the operator a way to check a reading, change a threshold or set the output directly.',
    method:[
      ['Sense and display','I connected a DHT11 temperature and humidity sensor and an I²C LCD to an Arduino Uno. The ATmega328P reads the sensor and drives the DC fan through an L293D motor driver.'],
      ['Set the output','I used pulse-width modulation (PWM) to control the motor command. In automatic mode the firmware uses integer steps between two temperature thresholds. Manual mode holds the command selected by the operator.'],
      ['Check the serial link','At 9,600 baud, the board sends the temperature, humidity and output command over UART. I wrote a Tkinter interface to plot these readings, switch modes and export sessions.']
    ],
    result:'My serial capture shows 25 °C, 68% relative humidity and a command of 116. That value matches the integer calculation in the firmware.',
    limitation:'The circuit has no rotation sensor. The command tells me how I drove the motor, but I cannot infer its revolutions per minute from that value alone.',
    next:'I would add a tachometer to compare commanded output with measured speed under load.',
    media:[['Running','hardware-running.jpg','My prototype with the fan running, the motor driver, sensor and LCD.'],['Stopped','hardware-idle.jpg','The same prototype with the fan stationary.'],['Serial capture','serial-capture.png','The original UART capture shows the three values 25, 68 and 116.'],['Circuit','circuit-schematic.png','Original prototype schematic. Use the wiring guide below for the revised firmware pin map.'],['Dashboard','gui-analytics.png','The desktop dashboard plots temperature, humidity and the PWM command.']],
    links:[['Watch prototype demo','https://youtu.be/PRpInFFTKfk'],['Firmware logic','firmware/control.h'],['Wiring guide','docs/hardware-overview.md'],['Serial protocol','docs/serial-protocol.md'],['Desktop code','gui/pythonapp.py']]
  },
  {
    slug:'webots',title:'Steering an e-puck around obstacles',category:'Robotics',icon:'epuck',
    context:'Intelligent robotics · Team simulation',repo:'webots-epuck-controllers',
    tools:'Webots · Python · Genetic algorithms',
    lead:'When an obstacle breaks a line-following route, how does a robot find the line again?',
    contribution:'I worked on the fitness function and sensor inputs for our evolutionary controller.',
    finding:'Our rule-based controller returned to the line twice in a 60-second recording.',
    search:'eagle vision neural network light Braitenberg BBR autonomous robot sensors',
    problem:'A robot that only follows a line gets stuck when an obstacle covers it. Our team tested how fixed rules and learned wheel commands respond to the sensors in different Webots tasks.',
    method:[
      ['Follow, avoid and recover','Our finite-state controller switches between line following, obstacle avoidance, wall following and searching. We logged the active state at every controller step.'],
      ['Seek light','For a separate world we combined light-seeking behaviour with obstacle avoidance. The two recordings spent 81.32% and 80.44% of their samples in light-following mode.'],
      ['Score wheel commands','I helped extend the inputs to three ground and eight proximity readings. I worked on the reward for forward motion, wheel-speed agreement and line position, with a penalty for getting too close to obstacles. We shared the implementation, poster, video and documentation.']
    ],
    result:'In 1,875 recorded samples, the line controller switched from wall following back to line tracking at 22.048 s and 48.320 s. Our evolutionary controller favoured left turns and collided in a different layout.',
    limitation:'The tasks used different worlds. Controller states show when the robot changed behaviour. They cannot establish collision-free performance across layouts.',
    next:'I would test the saved weights on a mirrored course to see whether the left-turn preference persists.',
    media:[['State changes','line-states.png','The line controller left wall following twice during this one-minute simulation.'],['Original plot','figure_1_arbitration.png','Our original arbitration figure. The time axis is in seconds despite the millisecond label in the submitted figure.'],['Reward examples','fitness.png','Worked examples of how the fitness function scores wheel motion. These are calculated examples.']],
    links:[['Fitness function','evolutionary-control/controllers/epuck_starter/fitness.py'],['Line recording','data/line.csv'],['Team contributions','docs/notes.md'],['Original figures and units','docs/original/README.md']]
  },
  {
    slug:'image-processing',title:'Reconstructing a shape in MATLAB',category:'Vision',icon:'shape',
    context:'Image processing · Numerical study',repo:'matlab-image-processing',
    tools:'MATLAB · Fourier descriptors · Wavelets',
    lead:'How much of a shape can I discard before its corners disappear?',
    contribution:'I traced a cross and reconstructed its outline using progressively more Fourier coefficients.',
    finding:'Ten coefficients recovered the 44-point boundary with 0.017 pixels of RMS error.',
    search:'image processing enhancement digit recognition segmentation skeletons haar Zhang Suen',
    problem:'A shape descriptor needs to preserve the parts that distinguish an object. For a cross, the inside corners are easy to lose when the outline is simplified.',
    method:[
      ['Trace the contour','I followed the connected edge of a binary cross and stored each of the 44 coordinate pairs as a complex number.'],
      ['Rebuild the outline','I took the Fourier transform and kept the coefficients with the largest magnitudes. I compared each reconstructed point to the corresponding original point after the inverse transform.'],
      ['Test other representations','I also compared skeleton extraction on nine masks and image compression with FFT, DCT, Haar and db4. I used PSNR and SSIM to compare reconstructions at six retention settings.']
    ],
    result:'Two coefficients produced a near circle. Four brought back the arms. With ten, the root mean square displacement fell from 1.248 to 0.017 pixels. In a separate recognition experiment, a four-epoch digit classifier reached 93.08% validation accuracy.',
    limitation:'The outline result describes one shape. The number of retained coefficients alone cannot tell me how many bytes a compressed file will occupy. The digit experiment also used a random split.',
    next:'I would repeat the boundary comparison on several silhouettes and compare errors at the corners separately.',
    media:[['Boundary comparison','descriptor-comparison.png','The original outline and reconstructions using 2, 4, 6 and 10 coefficients. This existing numerical check uses the same points as the MATLAB script.']],
    links:[['Boundary code','transforms/fourier_boundary.m'],['Compression study','transforms/transform_compression.m'],['Skeleton methods','skeletons/compare_skeletons.m'],['Digit classifier','enhancement/digit_classifier.m']]
  },
  {
    slug:'letter-sorting',title:'Letter sorting gantry',category:'Automation',icon:'gantry',
    context:'Mechanical systems · Team simulation',repo:null,
    tools:'Webots · MATLAB · Simulink · Stateflow',
    lead:'How can a conveyor and a three-axis gantry hand off a letter without losing track of its destination?',
    contribution:'I refined the Webots model and helped sequence and test the transfer from conveyor to shelf.',
    finding:'Our team placed letters within 1.8 mm of their targets in simulation.',
    search:'PPP Cartesian robot mechanical integration control letter organizer',
    problem:'The conveyor must bring the envelope to a fixed pickup point. The gantry needs both a position and a valid destination before it can move the letter to a shelf.',
    method:[
      ['Coordinate three linear axes','We modelled a Cartesian gantry with three sliding joints. I helped build and refine the Webots assembly and integrate it with our control logic.'],
      ['Sequence the transfer','I contributed to the MATLAB and Stateflow logic for conveyor motion, pickup and shelf placement. We grouped destinations by surname initial and gave unclassified letters a separate destination.'],
      ['Validate the handoff','We checked the sequence in simulation from arrival to placement. I supported the integration tests, team report and presentation.']
    ],
    result:'We validated final placement to within 1.8 mm in the simulated system. That measurement describes where the letter landed. It says nothing about how often a name was read correctly.',
    limitation:'We did not measure physical belt slip, paper flex or gripper wear. This is a team case study. The project files are not public.',
    next:'I would vary the arrival angle and belt speed to check how sensitive pickup is to envelope position.',
    media:[],links:[]
  },
  {
    slug:'food-recognition',title:'Food classification and calorie prediction',category:'Machine learning',icon:'food',
    context:'Data mining and machine learning · Team project',repo:'food-classification-and-calorie-prediction',
    tools:'Python · scikit-learn · XGBoost',
    lead:'Our team used nutrition labels to estimate calories and photos to recognise food categories.',
    contribution:'I built the Random Forest and XGBoost regressors and compared their errors on the same menu items.',
    finding:'XGBoost missed by 22.48 kcal on average. Random Forest had the lower root mean square error.',
    search:'dmml EfficientNetB0 classification TensorFlow supervised learning pandas regression',
    problem:'A photograph shows what a food looks like, but the calorie estimate depends on nutritional quantities. We evaluated the two tasks separately so that classification accuracy could never be mistaken for calorie accuracy.',
    method:[
      ['Read the labels','We used 455 menu items from seven restaurants. Each input included 13 nutrition measurements and 16 category indicators. We excluded restaurant and item names.'],
      ['Compare my regressors','I used 318 training items, 68 validation items and 69 held-out items. I compared absolute error with root mean square error, which gives a larger penalty to the biggest misses.'],
      ['Classify the photographs','Our team compared five image classifiers across 17 categories. Ewin Varghese implemented EfficientNetB0. It correctly classified 88.27% of 2,182 test images.']
    ],
    result:'XGBoost had the lower mean absolute error, 22.48 kcal against 23.41 kcal. Random Forest had the lower root mean square error, 32.11 kcal against 40.66 kcal. My choice would depend on the cost of a large miss.',
    limitation:'The inputs include calories from fat, a component of total calories. These tests cannot establish performance on unseen restaurants or estimate portions from photos.',
    next:'I would hold out entire restaurants and rerun the comparison without calories from fat.',
    media:[['Feature importance','regression-feature-importance.jpg','The original figure from page 8 of our report. Total fat and calories from fat ranked highest in my Random Forest model.']],
    links:[['Regression scores','results/regression.csv'],['Test predictions','results/test_predictions.csv'],['Image metrics','results/image_metrics.csv'],['Notebooks','tree:notebooks'],['Trained networks','releases/tag/v1.0.0']]
  }
];
module.exports = projects;
