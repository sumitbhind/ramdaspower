<?php include '../../../../config.php'; ?>


<!DOCTYPE html>
<html lang="en">


<head>
    <meta charset="utf-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    <title>EasyPact EZC</title>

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
            margin-top: 10px;
            margin-bottom: 10px;
            text-align: justify;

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
                        <h1>EasyPact EZC</h1>
                    </div>
                    <div class="page-breadcrumb-inner">
                        <div class="page-breadcrumb">
                            <div class="breadcrumb-list">
                                <ul>
                                    <li><a href="<?php echo BASE_URL . 'index.php'; ?>">Home</a></li>
                                    <li><a href="<?php echo BASE_URL . 'schneider.php'; ?>">Schneider</a></li>
                                    <li><a href="<?php echo BASE_URL . 'schneider/lv-products.php'; ?>">LV Products</a></li>
                                    <li><a href="<?php echo BASE_URL . 'schneider/lv-products/moulded-case-circuit-breakers/moulded-case-circuit-breakers.php'; ?>">Moulded Case Circuit Breakers</a></li>
                                    <li><a href="#">EasyPact EZC</a></li>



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
                        <h2 class="ramdas-heading">EasyPact EZC</h2>
                        <img src="<?php echo BASE_URL . 'images/schneider/moulded-case-circuit-breakers-inside/easypact-ezc.png'; ?>" alt="EasyPact CVS MCCBs" class="ramdas-image">
                        <a href="<?php echo BASE_URL . 'contact.php'; ?>" target="_blank" class="ramdas-btn">Enquiry Now</a>
                    </div>

                    <!-- Right Box -->
                    <div class="ramdas-card">
                        <!-- <h2 class="ramdas-heading">Range Overview (up to 630A)</h2> -->

                        <h2 class="ramdas-heading-p"> With just three sizes of circuit breakers, Schneider Electric’s EasyPact EZC system is the simple, universal solution, particularly
                            adapted to Buildings and OEM segments </h2>
                        <ul class="ramdas-list">

                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Suitability for Isolation ensures safety </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Compliance to RoHS (Restriction of Hazardous Substances) for environment safety </li>
                        </ul>
                        <br>

                        <h2 class="ramdas-heading-p"> Range Details: </h2>
                        <ul class="ramdas-list">
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Global MCCB offer from 15A to 600A </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Operating voltage upto 550VAC </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> 1P, 2P, 3P and 4P versions available </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> EZC AC version is suitable for DC applications upto 250V DC (15A to 250A breaking capacity up to 30kA) </li>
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