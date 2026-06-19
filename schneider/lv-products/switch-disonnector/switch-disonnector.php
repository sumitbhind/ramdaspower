<?php include '../../../config.php'; ?>


<!DOCTYPE html>
<html lang="en">


<head>
    <meta charset="utf-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    <title>Switch Disonnector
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
                        <h1>Switch Disonnector
                        </h1>
                    </div>
                    <div class="page-breadcrumb-inner">
                        <div class="page-breadcrumb">
                            <div class="breadcrumb-list">
                                <ul>
                                    <li><a href="<?php echo BASE_URL . 'index.php'; ?>">Home</a></li>
                                    <li><a href="<?php echo BASE_URL . 'schneider.php'; ?>">Schneider</a></li>
                                    <li><a href="<?php echo BASE_URL . 'schneider/lv-products.php'; ?>">LV Products</a></li>
                                    <li><a href="#">Switch Disonnector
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




    <!-- <h1>This all Old one</h1> -->



    <div class="container">
        <div class="row">





            <div class="col-md-12">
                <div class="ramdas-container my-5">
                    <!-- Left Box -->
                    <div class="ramdas-card text-center">
                        <h2 class="ramdas-heading">ComPact- INS & INV - Switch Disonnector</h2>
                        <img src="<?php echo BASE_URL . 'images/schneider/moulded-case-circuit-breakers-inside/switch-disonnector/compact-ins-and-inv-switch-disonnector.png'; ?>" alt="EasyPact CVS MCCBs" class="ramdas-image">
                        <a href="<?php echo BASE_URL . 'contact.php'; ?>" target="_blank" class="ramdas-btn">Enquiry Now</a>
                    </div>

                    <!-- Right Box -->
                    <div class="ramdas-card">
                        <ul class="ramdas-list">



                            <p class="ramdas-heading-seprate">For Low Voltage Circuit Control and Isolation - Incomers for Distribution Boards</p>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Conforms to IEC 60947-3/IS 13947 - 3 </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Rated operational voltages 500V/690V </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Range 40A to 2500A </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Rated operational current @ AC 23A </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> No deration upto 60° C </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Positive contact indication </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Common accessories with ComPact NSX/single auxillary contact </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Making capacity enhanced with ComPact NSX upstream </li>
                        </ul>
                    </div>
                </div>
            </div>











            <div class="col-md-12">
                <div class="ramdas-container my-5">
                    <!-- Left Box -->
                    <div class="ramdas-card-range-overview text-center">
                        <h2 class="ramdas-heading">SDF - Switch Disconnector Fuse units</h2>
                        <img src="<?php echo BASE_URL . 'images/schneider/moulded-case-circuit-breakers-inside/switch-disonnector/sdf-switch-disconnector-fuse-units.png'; ?>" alt="EasyPact CVS MCCBs" class="ramdas-image">
                        <a href="<?php echo BASE_URL . 'contact.php'; ?>" target="_blank" class="ramdas-btn">Enquiry Now</a>
                    </div>

                    <!-- Right Box -->
                    <div class="ramdas-card">
                        <ul class="ramdas-list">






                            <p class="ramdas-heading-seprate"> Fuse solutions from the world leader in electrical distribution </p>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> The most complete fuse device offer in single and double break - switch disconnector fuses, fuse switch
                                disconnectors and disconnector fuses </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Double break and Single break offer. </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Short-circuit and overload protection </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Isolation </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> On-load switching of circuits </li>


                            <p class="ramdas-heading-seprate"> Range Details: NX range Switch Disconnector Fuse </p>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> 32A to 630A TP, TPN & FP version suitable for DIN/BS fuses. </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> 4 break and 8 arcing zones </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> IP20 Fuse protection cover is standard. </li>



                            <p class="ramdas-heading-seprate"> Range Details: ISFT range Fuse Switch Disconnector </p>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> 100A to 630A TP, version suitable for DIN fuses. </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Single breaking and direct connection to busbars</li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> isolation with positive contact indication when the fuse-carrier assembly is in the open position (OFF). </li>
                            <p class="ramdas-heading-seprate"> Range Details: ISFL range Vertical Fuse Switch Disconnector </p>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> 160A to 1250A TP, version suitable for DIN fuses. </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Single breaking and direct connection to busbars</li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Two versions i.e Single pole or Three pole operation</li>

                        </ul>
                    </div>
                </div>
            </div>




            <div class="col-md-12">
                <div class="ramdas-container my-5">
                    <!-- Left Box -->
                    <div class="ramdas-card text-center">
                        <h2 class="ramdas-heading">FuPact - Switch Disconnector Fuse units</h2>
                        <img src="https://placehold.co/400x400/png" alt="EasyPact CVS MCCBs" class="ramdas-image">
                        <a href="<?php echo BASE_URL . 'contact.php'; ?>" target="_blank" class="ramdas-btn">Enquiry Now</a>
                    </div>

                    <!-- Right Box -->
                    <div class="ramdas-card">
                        <ul class="ramdas-list">




                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Complete Range from 32 to 630A in TP, TP+N & FP version suitable for
                                DIN/BS fuses. </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> 4 breaks and 8 arcing points </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> IP20 Fuse Protection Cover is standard </li>
                            <li><i style="font-size:18px" class="fa">&#xf058;</i> Higher Mechanical and Electrical life. </li>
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