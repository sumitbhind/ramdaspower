<?php include '../../../../config.php'; ?>


<!DOCTYPE html>
<html lang="en">


<head>
    <meta charset="utf-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    <title>EasyPact NW</title>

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
                        <h1>EasyPact NW</h1>
                    </div>
                    <div class="page-breadcrumb-inner">
                        <div class="page-breadcrumb">
                            <div class="breadcrumb-list">
                                <ul>
                                    <li><a href="<?php echo BASE_URL . 'index.php'; ?>">Home</a></li>
                                    <li><a href="<?php echo BASE_URL . 'schneider.php'; ?>">Schneider</a></li>
                                    <li><a href="<?php echo BASE_URL . 'schneider/lv-products.php'; ?>">LV Products</a></li>
                                    <li><a href="<?php echo BASE_URL . 'schneider/lv-products/air-circuit-breakers/air-circuit-breakers.php'; ?>">Air Circuit Breakers
                                        </a></li>
                                    <li><a href="#">EasyPact NW</a></li>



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




    <!-- <h1>This all Old one</h1> -->



    <div class="container">
        <div class="row">
            <div class="col-md-12">
                <div class="ramdas-container my-5">
                    <!-- Left Box -->
                    <div class="ramdas-card-range-overview text-center">
                        <h2 class="ramdas-heading">EasyPact NW - Draw-out type Circuit breakers and
                            Switch Disconnectors 800-4000A</h2>
                        <img src="<?php echo BASE_URL . 'images/schneider/moulded-case-circuit-breakers-inside/air-circuit-breakers/easypact-nw/easypact-nw-draw-out-type-circuit-breakers-and-switch-disconnectors-800-4000a.png'; ?>" alt="EasyPact CVS MCCBs" class="ramdas-image">
                        <a href="<?php echo BASE_URL . 'contact.php'; ?>" target="_blank" class="ramdas-btn">Enquiry Now</a>
                    </div>

                    <!-- Right Box -->
                    <div class="ramdas-card">
                        <!-- <h2 class="ramdas-heading">Range Overview (up to 630A)</h2> -->
                        <ul class="ramdas-list">

                            <!-- <h2 class="ramdas-heading-seprate">NSX Thermal Magnetic Trip Unit (TM-D) </h2> -->






                            <li><i style="font-size:18px" class="fa">&#xf058;</i> BIS Certified </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Conforms to IS/ IEC 60947-2 & 3</li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Microprocessor based TSS trip systems with switchable thermal memory</li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> No derating up to 50˚C</li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Zone Selective Interlocking</li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Fully rated neutral with inbuilt protection</li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> NFC wireless to EPD App</li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Visible Interactive health indication.</li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Pre trip alarm & individual fault indicating LEDs</li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Icu=Ics=Icw(1sec) =50kA @ 440V AC</li>
                        </ul>




                    </div>
                </div>
            </div>




            <div class="col-md-12">
                <div class="ramdas-container my-5">
                    <!-- Left Box -->
                    <div class="ramdas-card text-center">
                        <h2 class="ramdas-heading">EasyPact NW - Fixed type Circuit breakers & Switch Disconnectors 800-4000A EasyPact NW</h2>
                        <img src="<?php echo BASE_URL . 'images/schneider/moulded-case-circuit-breakers-inside/air-circuit-breakers/easypact-nw/easypact-nw-fixed-type-circuit-breakers-and-switch-disconnectors-800-4000a-easypact-nw.png'; ?>" alt="ComPact NSX - Circuit Breakers for Motor Protection" class="ramdas-image">
                        <a href="<?php echo BASE_URL . 'contact.php'; ?>" target="_blank" class="ramdas-btn">Enquiry Now</a>
                    </div>

                    <!-- Right Box -->
                    <div class="ramdas-card">
                        <!-- <h2 class="ramdas-heading">Range Overview (up to 630A)</h2> -->



                        <ul class="ramdas-list">

                            <!-- <h2 class="ramdas-heading-seprate">NSX Thermal Magnetic Trip Unit (TM-D) </h2> -->






                            <!-- <li><i style="font-size:18px" class="fa">&#xf058;</i> BIS Certified </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Conforms to IS/ IEC 60947-2 & 3</li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Microprocessor based TSS trip systems with switchable thermal memory</li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> No derating up to 50˚C</li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Zone Selective Interlocking</li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Fully rated neutral with inbuilt protection</li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> NFC wireless to EPD App</li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Visible Interactive health indication.</li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Pre trip alarm & individual fault indicating LEDs</li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Icu=Ics=Icw(1sec) =50kA @ 440V AC</li> -->


                            <li><i style="font-size:18px" class="fa">&#xf058;</i> BIS Certified </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Conforms to IS/ IEC 60947-2 & 3</li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Microprocessor based TSS trip systems with switchable thermal memory</li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> No derating up to 50˚C</li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Zone Selective Interlocking</li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Fully rated neutral with inbuilt protection</li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> NFC wireless to EPD App</li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Visible Interactive health indication.</li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Pre trip alarm & individual fault indicating LEDs</li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Icu=Ics=Icw(1sec) =50kA @ 440V AC</li>
                        </ul>
                    </div>
                </div>
            </div>



            <div class="col-md-12">
                <div class="ramdas-container my-5">
                    <!-- Left Box -->
                    <div class="ramdas-card text-center">
                        <h2 class="ramdas-heading">EasyPact NW - Draw-out type Circuit breakers and
                            Switch Disconnectors 630-1600A</h2>
                        <img src="<?php echo BASE_URL . 'images/schneider/moulded-case-circuit-breakers-inside/air-circuit-breakers/easypact-nw/easypact-nw-draw-out-type-circuit-breakers-and-switch-disconnectors-630-1600a.png'; ?>" alt="ComPact NSX - Circuit Breakers for Motor Protection" class="ramdas-image">
                        <a href="<?php echo BASE_URL . 'contact.php'; ?>" target="_blank" class="ramdas-btn">Enquiry Now</a>
                    </div>

                    <!-- Right Box -->
                    <div class="ramdas-card">
                        <!-- <h2 class="ramdas-heading">Range Overview (up to 630A)</h2> -->



                        <ul class="ramdas-list">



                            <li><i style="font-size:18px" class="fa">&#xf058;</i> BIS Certified </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Conforms to IS/ IEC 60947-2 & 3</li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Microprocessor based TSS trip systems with switchable thermal memory</li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> No derating up to 50˚C</li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Zone Selective Interlocking</li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Fully rated neutral with inbuilt protection</li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> NFC wireless to EPD App</li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Visible Interactive health indication.</li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Pre trip alarm & individual fault indicating LEDs</li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Icw(1sec) =50kA @ 440V AC</li>
                        </ul>
                    </div>
                </div>
            </div>



            <div class="col-md-12">
                <div class="ramdas-container my-5">
                    <!-- Left Box -->
                    <div class="ramdas-card text-center">
                        <h2 class="ramdas-heading">EasyPact NW - Fixed type Circuit breakers & Switch
                            Disconnectors 630-1600A</h2>
                        <img src="<?php echo BASE_URL . 'images/schneider/moulded-case-circuit-breakers-inside/air-circuit-breakers/easypact-nw/easypact-nw-fixed-type-circuit-breakers-and-switch-disconnectors-630-1600a.png'; ?>" alt="ComPact NSX - Circuit Breakers for Motor Protection" class="ramdas-image">
                        <a href="<?php echo BASE_URL . 'contact.php'; ?>" target="_blank" class="ramdas-btn">Enquiry Now</a>
                    </div>

                    <!-- Right Box -->
                    <div class="ramdas-card">
                        <!-- <h2 class="ramdas-heading">Range Overview (up to 630A)</h2> -->



                        <ul class="ramdas-list">








                            <li><i style="font-size:18px" class="fa">&#xf058;</i> BIS Certified</li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Conforms to IS/ IEC 60947-2 & 3</li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Microprocessor based TSS trip systems with switchable thermal memory</li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> No derating up to 50˚C</li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Zone Selective Interlocking</li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Fully rated neutral with inbuilt protection</li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> NFC wireless to EPD App</li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Visible Interactive health indication.</li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Pre trip alarm & individual fault indicating LEDs</li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Icw(1sec) =50kA @ 440V AC</li>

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