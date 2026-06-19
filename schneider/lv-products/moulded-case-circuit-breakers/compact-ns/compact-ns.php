<?php include '../../../../config.php'; ?>


<!DOCTYPE html>
<html lang="en">


<head>
    <meta charset="utf-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    <title>ComPact NS</title>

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
                        <h1>ComPact NS</h1>
                    </div>
                    <div class="page-breadcrumb-inner">
                        <div class="page-breadcrumb">
                            <div class="breadcrumb-list">
                                <ul>
                                    <li><a href="<?php echo BASE_URL . 'index.php'; ?>">Home</a></li>
                                    <li><a href="<?php echo BASE_URL . 'schneider.php'; ?>">Schneider</a></li>
                                    <li><a href="<?php echo BASE_URL . 'schneider/lv-products.php'; ?>">LV Products</a></li>
                                    <li><a href="<?php echo BASE_URL . 'schneider/lv-products/moulded-case-circuit-breakers/moulded-case-circuit-breakers.php'; ?>">Moulded Case Circuit Breakers</a></li>
                                    <li><a href="#">ComPact NS</a></li>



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
            <!-- <div class="col-md-12">
                <div class="ramdas-container my-5">
                    
                    <div class="ramdas-card-range-overview text-center">
                        <h2 class="ramdas-heading">ComPact NS - Micrologic Control Units - Salient Features</h2>
                        <img src="https://placehold.co/800x800" alt="EasyPact CVS MCCBs" class="ramdas-image">
                        <a href="<?php echo BASE_URL . 'contact.php'; ?>" target="_blank" class="ramdas-btn">Enquiry Now</a>
                    </div>

                   
                    <div class="ramdas-card">
                       











                        <h2 class="ramdas-heading-seprate">Circuit breakers and switch-disconnectors from 800 to 1600A </h2>

                        <ul class="ramdas-list">
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Category B MCCBs </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Ethernet based monitoring, control, alarm notification for energy, asset and network management </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Built-in energy metering with combined accuracy class of 2% for improved energy efficiency </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Total Discrimination </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> With Micrologic Trip Units (Common for ACBs & MCCBs) - Unique Feature </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Available in both fixed & drawout versions, manually & electrically operated </li>
                        </ul>
                    </div>
                </div>
            </div> -->




            <div class="col-md-12">
                <div class="ramdas-container my-5">
                    <!-- Left Box -->
                    <div class="ramdas-card text-center">
                        <h2 class="ramdas-heading">ComPact NS - New Gen Compact NS</h2>
                        <img src="<?php echo BASE_URL . 'images/schneider/moulded-case-circuit-breakers-inside/compact-ns/compact-ns-new-gen-compact-ns.png'; ?>" alt="EasyPact CVS MCCBs" class="ramdas-image">
                        <a href="<?php echo BASE_URL . 'contact.php'; ?>" target="_blank" class="ramdas-btn">Enquiry Now</a>
                    </div>

                    <!-- Right Box -->
                    <div class="ramdas-card">
                        <!-- <h2 class="ramdas-heading">Range Overview (up to 630A)</h2> -->

                        <ul class="ramdas-list">
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Features new-generation Micrologic E, P, and H units for built-in power/energy metering, advanced protection, and electrical analysis. </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Provides up to 200 kA at 415V, ensuring robust short-circuit protection for demanding applications. </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Guarantees precise fault isolation as standard, reducing downtime in cascaded systems. </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Uniform dimensions from 630A to 3200A minimize switchboard space while supporting fixed/withdrawable formats. </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Supports Modbus/Ethernet communication for remote monitoring, IoT integration, and energy management. </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Includes semi-transparent front covers for auxiliary visibility, screwless auxiliaries, and ergonomic toggles for easier installation and maintenance. </li>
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