<?php include '../../../config.php'; ?>


<!DOCTYPE html>
<html lang="en">


<head>
    <meta charset="utf-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    <title>Automatic Transfer Switch
    </title>

    <?php include ROOT_PATH . '/common/links.php'; ?>

    <style>
        .ramdas-container {
            display: flex;
            flex-wrap: wrap;
            gap: 20px;
        }

        .ramdas-card {
            background-color: #fff;
            border-radius: 12px;
            box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
            padding: 25px;
            flex: 1;
            min-width: 300px;
        }

        .ramdas-card-range-overview {
            background-color: #fff;
            border-radius: 12px;
            box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
            padding: 25px;
            flex: 1;
            height: 474px;
        }

        .ramdas-heading {
            font-size: 19px;
            font-weight: 600;
            color: #272221;
            margin-bottom: 38px;
            text-align: center;
        }

        .ramdas-heading-p {
            font-size: 18px;
            font-weight: 600;
            color: #272221;
            margin-top: 18px;
            margin-bottom: 18px;
            text-align: left;

        }

        .ramdas-image {
            width: 250px;
            height: 250px;
            border-radius: 10px;
            margin-bottom: 20px;
        }

        .ramdas-btn {
            display: block;
            width: 60%;
            margin: 0 auto;
            padding: 12px 0;
            text-align: center;
            background-color: #3f4142;
            color: #fff;
            font-size: 18px;
            font-weight: bold;
            text-decoration: none;
            border-radius: 8px;
            transition: 0.3s;
        }

        .ramdas-btn:hover {
            color: #fff;
        }



        /* Bullets CSS */
        .ramdas-list {
            list-style: none;
            /* Remove default bullets */
            padding-left: 0;
        }

        .ramdas-list li {
            position: relative;
            padding-left: 35px;
            color: #000;
            margin-bottom: 12px;
            font-size: 14px;
        }

        .ramdas-list li i {
            position: absolute;
            left: 0;
            top: 0;
            color: #09a35b;
            /* blue color for check mark */
        }

        /* Responsive */
        @media (max-width: 768px) {
            .ramdas-heading {
                font-size: 22px;
            }

            .ramdas-btn {
                width: 80%;
            }
        }
    </style>
</head>

<body>
    <!-- Pre Loader -->
    
    <!--  header top start  -->
    <?php include  ROOT_PATH . '/common/header.php'; ?>

    <!-- Breadcrumb Wrapper -->
    <div class="breadcrumb-wrapper">
        <div class="images-overlay"></div>
        <div class="container">
            <div class="row">
                <div class="col-md-12">
                    <div class="page-heading">
                        <h1>Automatic Transfer Switch
                        </h1>
                    </div>
                    <div class="page-breadcrumb-inner">
                        <div class="page-breadcrumb">
                            <div class="breadcrumb-list">
                                <ul>
                                    <li><a href="<?php echo BASE_URL . 'index.php'; ?>">Home</a></li>
                                    <li><a href="<?php echo BASE_URL . 'schneider.php'; ?>">Schneider</a></li>
                                    <li><a href="<?php echo BASE_URL . 'schneider/lv-products.php'; ?>">LV Products</a></li>
                                    <li><a href="#">Automatic Transfer Switch
                                        </a></li>


                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <!-- About Us area -->

    <!-- Google Map Start -->








    <div class="container">
        <div class="row">
            <div class="col-md-12">
                <div class="ramdas-container my-5">
                    <!-- Left Box -->
                    <div class="ramdas-card-range-overview text-center">
                        <h2 class="ramdas-heading">Automatic Transfer Switch - ASCO 7000 SERIES IEC Medium Voltage
                            Power Transfer Switch</h2>
                        <img src="<?php echo BASE_URL . 'images/schneider/moulded-case-circuit-breakers-inside/automatic-transfer-switch/automatic-transfer-switch-asco-7000-series-iec-medium-voltage-power-transfer-switch.png'; ?>" alt="EasyPact CVS MCCBs" class="ramdas-image">
                        <a href="<?php echo BASE_URL . 'contact.php'; ?>" target="_blank" class="ramdas-btn">Enquiry Now</a>
                    </div>

                    <!-- Right Box -->
                    <div class="ramdas-card">
                        <!-- <h2 class="ramdas-heading">Range Overview (up to 630A)</h2> -->
                        <ul class="ramdas-list">


                            <li><i style="font-size:18px" class="fa">&#xf058;</i>Improves power availability by automatically transferring loads between normal and emergency power sources. </li>

                            <li><i style="font-size:18px" class="fa">&#xf058;</i>ASCO 7000 Series Medium Voltage ATS supports multiple configurations and switching modes, including delayed and closed transition, to suit diverse applications.</li>

                            <li><i style="font-size:18px" class="fa">&#xf058;</i>Fully conforms to IEC 62271-200, ensuring safety, performance, and reliability in medium-voltage environments.</li>

                            <li><i style="font-size:18px" class="fa">&#xf058;</i>Standard configuration includes PIX RoF cubicle sections, Normal Source Circuit Breaker, Emergency Source Circuit Breaker, and Load Feeder section.</li>

                            <li><i style="font-size:18px" class="fa">&#xf058;</i>Powered by ASCO’s Group 5 controller, delivering precise monitoring, control, and dependable source transfer operations. </li>


                            <!-- Sure — here it is in **6 short lines**:

                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Automatically transfers loads between normal and emergency power sources. </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Supports multiple configurations with delayed and closed transition modes.</li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Fully compliant with IEC 62271-200 safety and performance standards.</li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Includes PIX RoF cubicles with normal, emergency, and load feeder breakers.</li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Designed for reliable operation in medium-voltage applications.</li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Powered by ASCO Group 5 controller for precise monitoring and control.</li> -->

                        </ul>


                    </div>
                </div>
            </div>




            <div class="col-md-12">
                <div class="ramdas-container my-5">
                    <!-- Left Box -->
                    <div class="ramdas-card-range-overview text-center">
                        <h2 class="ramdas-heading">Automatic Transfer Switch - ATS (ASCO) Series 7000/300 </h2>
                        <img src="<?php echo BASE_URL . 'images/schneider/moulded-case-circuit-breakers-inside/automatic-transfer-switch/automatic-transfer-switch-ats-asco-series-7000300.png'; ?>" alt="EasyPact CVS MCCBs" class="ramdas-image">
                        <a href="<?php echo BASE_URL . 'contact.php'; ?>" target="_blank" class="ramdas-btn">Enquiry Now</a>
                    </div>

                    <!-- Right Box -->
                    <div class="ramdas-card">
                        <!-- <h2 class="ramdas-heading">Range Overview (up to 630A)</h2> -->
                        <ul class="ramdas-list">

                            <!-- <li><i style="font-size:18px" class="fa">&#xf058;</i> BIS Certified </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Ics = 100% Icu as per IEC 60947-2 </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Suitable for Isolation </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Adjustable Overload from 0.4 to 1 x In </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Adjustable Short Circuit from 1.4 to 10 x Ir </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Adjustable Neutral Protection - N, N/2,OFF for 4 Pole MCCB </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Inbuilt Thermal Memory </li>-->



                            <li><i style="font-size:18px" class="fa">&#xf058;</i>Designed to detect loss of normal power and automatically transfer load to backup source (e.g., generator) in milliseconds, ensuring continuity of power for critical systems. </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i>Supports open transition (break-before-make), closed transition (make-before-break), and delayed transition modes, adaptable to different load types and continuity needs. </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i>Covers ampacities from small (30 A) to large industrial sizes up to 4000 A, with options for bypass-isolation and service-entrance configurations. </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i>Includes microprocessor controller with keypad and LCD, source availability indicators, communications capability (e.g., for remote monitoring via serial/Modbus), and event diagnostics. </li>
                            <!-- <li><i style="font-size:18px" class="fa">&#xf058;</i>Optional bypass-isolation switch design allows testing and maintenance without interrupting load power, ideal for data centers, hospitals, telecom and mission-critical installations. Drawout design simplifies serviceability. </li> -->

                        </ul>
                    </div>
                </div>
            </div>




            <div class="col-md-12">
                <div class="ramdas-container my-5">
                    <!-- Left Box -->
                    <div class="ramdas-card-range-overview text-center">
                        <h2 class="ramdas-heading">Automatic Transfer Switch - WOTPC</h2>
                        <img src="<?php echo BASE_URL . 'images/schneider/moulded-case-circuit-breakers-inside/automatic-transfer-switch/automatic-transfer-switch-wotpc.png'; ?>" alt="EasyPact CVS MCCBs" class="ramdas-image">
                        <a href="<?php echo BASE_URL . 'contact.php'; ?>" target="_blank" class="ramdas-btn">Enquiry Now</a>
                    </div>

                    <!-- Right Box -->
                    <div class="ramdas-card">
                        <ul class="ramdas-list">

                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Conforming to IEC 60947-6-1 </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Solenoid operated, Built-in Microprocessor Controller </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> 1000-4000 Amps in same compact frame </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Utilization Category: AC 33A </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Mechanical Endurance: 20,000 ops </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Rated Short circuit withstand of 65 kA, 3sec & 90 kA, 1sec </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Built in RS 485 por t for communication </li>
                        </ul>
                    </div>
                </div>
            </div>















            <div class="col-md-12">
                <div class="ramdas-container my-5">
                    <!-- Left Box -->
                    <div class="ramdas-card-range-overview text-center">
                        <h2 class="ramdas-heading">Automatic Transfer Switch - TransferPacT Active Automatic</h2>
                        <img src="<?php echo BASE_URL . 'images/schneider/moulded-case-circuit-breakers-inside/automatic-transfer-switch/automatic-transfer-switch-transferpact-active-automatic.png'; ?>" alt="EasyPact CVS MCCBs" class="ramdas-image">
                        <a href="<?php echo BASE_URL . 'contact.php'; ?>" target="_blank" class="ramdas-btn">Enquiry Now</a>
                    </div>

                    <!-- Right Box -->
                    <div class="ramdas-card">
                        <ul class="ramdas-list">



                            <p class="ramdas-heading-seprate"> TransferPacT is an Ecostruxure-ready advance transfer switch to maximize reliability and uptime for your facility. </p>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Conforming to IEC 60947-6-1 </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Solenoid operated, Built-in Microprocessor Controller </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Fast transfer time of &lt;500ms </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> 2,3 and 4 Pole configuration ranging within 32-800A </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Three position, Open transition transfer switch </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Extreme Environment proof with operating temperature of -25 to 70°C </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Utilization Category: AC 33A/B </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Tested for Total Discrimination with ComPacT NSXm Circuit breakers for seamless integration. </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Scalable with plug and play - 10 function modules </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Connectivity with compliance to cyber security standard IEC 62443,
                                SL1 Level </li>



                        </ul>
                    </div>
                </div>
            </div>









            <div class="col-md-12">
                <div class="ramdas-container my-5">
                    <!-- Left Box -->
                    <div class="ramdas-card text-center">
                        <h2 class="ramdas-heading">Automatic Transfer Switch - TransferPacT Active Automatic</h2>
                        <img src="https://placehold.co/600x400/png" alt="EasyPact CVS MCCBs" class="ramdas-image">
                        <a href="<?php echo BASE_URL . 'contact.php'; ?>" target="_blank" class="ramdas-btn">Enquiry Now</a>
                    </div>

                    <!-- Right Box -->
                    <div class="ramdas-card">
                        <ul class="ramdas-list">





                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Ensures proper coordination between TransferPacT Active Automatic and upstream circuit breakers. </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Confirms selective protection so only the nearest device trips during a fault. </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Defines short-circuit withstand and making capacities for safe operation. </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Identifies fully protected (totally coordinated) and limited protection combinations. </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Improves system safety, reliability, and compliance in automatic power transfer systems. </li>

                        </ul>
                    </div>
                </div>
            </div>


            <div class="col-md-12">
                <div class="ramdas-container my-5">
                    <!-- Left Box -->
                    <div class="ramdas-card-range-overview text-center">
                        <h2 class="ramdas-heading">Automatic Transfer Switch - WATSN (ATS and RTS)</h2>
                        <img src="<?php echo BASE_URL . 'images/schneider/moulded-case-circuit-breakers-inside/automatic-transfer-switch/automatic-transfer-switch-watsn-ats-and-rts.png'; ?>" alt="EasyPact CVS MCCBs" class="ramdas-image">
                        <a href="<?php echo BASE_URL . 'contact.php'; ?>" target="_blank" class="ramdas-btn">Enquiry Now</a>
                    </div>

                    <!-- Right Box -->
                    <div class="ramdas-card">
                        <ul class="ramdas-list">
                            <!-- 
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Ensures proper coordination between TransferPacT Active Automatic and upstream circuit breakers. </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Confirms selective protection so only the nearest device trips during a fault. </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Defines short-circuit withstand and making capacities for safe operation. </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Identifies fully protected (totally coordinated) and limited protection combinations. </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Improves system safety, reliability, and compliance in automatic power transfer systems. </li> -->


                            <p class="ramdas-heading-seprate"> WATSN is a Compact , Easy and Scalable Transfer Switch for safe
                                and reliable source management. </p>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Conforming to IEC 60947-6-1 </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Automatic and Remote Transfer switches </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Three Position, Open Transition Transfer Switch </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> 2,3,4 pole configurations ranging within 63 -630A </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Fast Transfer Speed of &lt;100ms </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Solenoid operated, Built-in Microprocessor Controller(for ATS) </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Reduced size and footprint upto 30% </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Tested for Total Discrimination with EasyPacT CVS Circuit breakers for
                                seamless integration in the power train. </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Utilization Category: AC 33B </li>
                        </ul>
                    </div>
                </div>
            </div>




            <div class="col-md-12">
                <div class="ramdas-container my-5">
                    <!-- Left Box -->
                    <div class="ramdas-card text-center">
                        <h2 class="ramdas-heading">Automatic Transfer Switch - WATSN</h2>
                        <img src="https://placehold.co/600x400/png" alt="EasyPact CVS MCCBs" class="ramdas-image">
                        <a href="<?php echo BASE_URL . 'contact.php'; ?>" target="_blank" class="ramdas-btn">Enquiry Now</a>
                    </div>

                    <!-- Right Box -->
                    <div class="ramdas-card">
                        <ul class="ramdas-list">
                            <!-- 
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Ensures proper coordination between TransferPacT Active Automatic and upstream circuit breakers. </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Confirms selective protection so only the nearest device trips during a fault. </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Defines short-circuit withstand and making capacities for safe operation. </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Identifies fully protected (totally coordinated) and limited protection combinations. </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Improves system safety, reliability, and compliance in automatic power transfer systems. </li> -->


                            <!-- <p class="ramdas-heading-seprate"> WATSN is a Compact , Easy and Scalable Transfer Switch for safe
                                and reliable source management. </p> -->






                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Shows coordination between WATSN ATS and upstream circuit protection devices (breaker selectivity). </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Indicates total selectivity conditions where the transfer switch and upstream breakers are fully coordinated. </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Lists short-circuit withstand/making capacities and related protection limits for WATSN with upstream breakers. </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Helps ensure proper protection and fault isolation without unnecessary trips. </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Guides correct selection/sizing of breakers and transfer switch combinations for reliable distribution design. </li>


                        </ul>
                    </div>
                </div>
            </div>
        </div>
    </div>








    <!-- CTA Wrapper Start -->


    <?php include  ROOT_PATH . '/common/footer.php'; ?>
    <!-- Footer Wrapper End -->


    <?php include  ROOT_PATH . '/common/scripts.php'; ?>

</body>


</html>