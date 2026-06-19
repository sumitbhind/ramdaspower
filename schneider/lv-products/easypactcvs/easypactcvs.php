<?php include '../../../config.php'; ?>


<!DOCTYPE html>
<html lang="en">


<head>
    <meta charset="utf-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    <title>EasyPact CVS</title>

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

            .page-breadcrumb {
                display: inline-block;
                padding: 12px 32px 12px 0;
                position: relative;
                top: -21px;
                font-size: 12px;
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
                        <h1>EasyPact CVS</h1>
                    </div>
                    <div class="page-breadcrumb-inner">
                        <div class="page-breadcrumb">
                            <div class="breadcrumb-list">
                                <ul>
                                    <li><a href="<?php echo BASE_URL . 'index.php'; ?>">Home</a></li>
                                    <li><a href="<?php echo BASE_URL . 'schneider.php'; ?>">Schneider</a></li>
                                    <li><a href="<?php echo BASE_URL . 'schneider/lv-products.php'; ?>">LV Products</a></li>
                                    <li><a href="#">EasyPact CVS</a></li>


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
                        <h2 class="ramdas-heading">EasyPact CVS - Range Overview (up to 630A)</h2>
                        <img src="<?php echo BASE_URL . 'images/schneider/range-overview-up-to-630a-newone.png'; ?>" alt="EasyPact CVS MCCBs" class="ramdas-image">
                        <a href="<?php echo BASE_URL . 'contact.php'; ?>" target="_blank" class="ramdas-btn">Enquiry Now</a>
                    </div>

                    <!-- Right Box -->
                    <div class="ramdas-card">
                        <!-- <h2 class="ramdas-heading">Range Overview (up to 630A)</h2> -->
                        <ul class="ramdas-list">
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> EasyPact CVS MCCBs up to 630A is the easy choice for all your most common electrical distribution applications</li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> EasyPact CVS also available with Electronic Trip release LSoI from 40A to 250A</li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Encapsulated double break roto technique ensures outstanding current limiting capability</li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> High electrical / mechanical endurance for enhanced service life</li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Single accessory reference for different functions – on/off, trip and fault trip – improves shop floor efficiency</li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Separate electrical fault indication for ease of fault diagnosis</li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Class 2 front face, Locking in off position, Suitable for Isolation</li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Optimized footprint in two frame sizes</li>
                        </ul>

                        <h2 class="ramdas-heading-p mt-5"> Range Details: </h2>
                        <ul class="ramdas-list">
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Breaking capacity 25kA to 50kA, Ics = 100% Icu </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> TMD, MA, Electronic trip units (LSoI protection 40A to 630A) </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Electronic trip units (LSIG protection 25A to 630A) </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> 3P & 4P versions available </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Common accessories upto 630A </li>
                        </ul>
                    </div>
                </div>
            </div>




            <div class="col-md-12">
                <div class="ramdas-container my-5">
                    <!-- Left Box -->
                    <div class="ramdas-card text-center">
                        <h2 class="ramdas-heading">EasyPact CVS - Moulded Case Circuit Breakers for
                            Distribution Network</h2>
                        <img src="<?php echo BASE_URL . 'images/schneider/easypact-cvs-moulded-case-circuit-breakers-for-distribution-network.png'; ?>" alt="EasyPact CVS MCCBs" class="ramdas-image">
                        <a href="<?php echo BASE_URL . 'contact.php'; ?>" target="_blank" class="ramdas-btn">Enquiry Now</a>
                    </div>

                    <!-- Right Box -->
                    <div class="ramdas-card">
                        <!-- <h2 class="ramdas-heading">Range Overview (up to 630A)</h2> -->
                        <ul class="ramdas-list">
                            <h2 class="ramdas-heading-seprate">EasyPact CVS 40 to 630A with Electronic Trip Unit ETS 2.2 <br> and ETS 2.3</h2>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> BIS Certified </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Ics = 100% Icu as per IEC 60947-2 </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Suitable for Isolation </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Adjustable Overload from 0.4 to 1 x In </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Adjustable Short Circuit from 1.4 to 10 x Ir </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Adjustable Neutral Protection - N, N/2,OFF for 4 Pole MCCB </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Inbuilt Thermal Memory </li>



                        </ul>
                    </div>
                </div>
            </div>




            <div class="col-md-12">
                <div class="ramdas-container my-5">
                    <!-- Left Box -->
                    <div class="ramdas-card text-center">
                        <h2 class="ramdas-heading">EasyPact CVS - Switch Disconnector Version</h2>
                        <img src="<?php echo BASE_URL . 'images/schneider/easypact-cvs-switch-disconnector-version.png'; ?>" alt="EasyPact CVS MCCBs" class="ramdas-image">
                        <a href="<?php echo BASE_URL . 'contact.php'; ?>" target="_blank" class="ramdas-btn">Enquiry Now</a>
                    </div>

                    <!-- Right Box -->
                    <div class="ramdas-card">
                        <ul class="ramdas-list">






                            <li><i style="font-size:18px" class="fa">&#xf058;</i> BIS Certified (upto 250A) </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Suitable for Isolation with positive contact indication as defined by standard
                                IEC 60947-3. </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Compliance to utilization categories AC22A or AC23A </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Self protected due to high magnetic-set release </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Two frame sizes upto 630A </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Available in fixed version. </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Common Accessories as that of EasyPact CVS circuit breaker </li>

                        </ul>
                    </div>
                </div>
            </div>






            <div class="col-md-12">
                <div class="ramdas-container my-5">
                    <!-- Left Box -->
                    <div class="ramdas-card text-center">
                        <h2 class="ramdas-heading">EasyPact CVS - Accessories</h2>
                        <img src="<?php echo BASE_URL . 'images/schneider/easypact-cvs-accessories-for-easypact-cvs.png'; ?>" alt="EasyPact CVS MCCBs" class="ramdas-image">
                        <a href="<?php echo BASE_URL . 'contact.php'; ?>" target="_blank" class="ramdas-btn">Enquiry Now</a>
                    </div>

                    <!-- Right Box -->
                    <div class="ramdas-card">
                        <ul class="ramdas-list">




                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Provide ON/OFF/TRIP status indications for remote monitoring and control circuits. </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Enable remote tripping and automatic disconnection during under-voltage conditions for enhanced safety. </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Allow safe and convenient breaker operation from the panel front, suitable for door-mounted applications. </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Prevent incorrect switching operations and allow padlocking in ON or OFF positions. </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Include spreaders, terminal shields, and connectors for easy cable termination and improved insulation. </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> External neutral CTs and related components support advanced protection functions on 3-pole breakers. </li>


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