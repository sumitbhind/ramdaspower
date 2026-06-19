<?php include '../../config.php'; ?>

<?php

$page = basename($_SERVER['PHP_SELF'], ".php");

// Define banner images for each page
$banner_images = [
    'power'     => 'images/image-banner/power.png',

];


// Use default banner if page is not listed
$banner_image = isset($banner_images[$page]) ? $banner_images[$page] : 'images/image-banner/default-banner.png';

?>

<!DOCTYPE html>
<html lang="en">


<head>
    <meta charset="utf-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    <title>Primary Air Insulated Switchgear</title>

    <style>
        /* .about-text {
            text-align: justify;
            color: #3c3c3c;
        }


        .custom-card {
            width: 320px;
            border-radius: 12px;
            overflow: hidden;
            background: #ffffff;
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
            transition: 0.3s ease;
        }

        .custom-card:hover {
            transform: translateY(-8px);
        }

        .card-image img {
            width: 100%;
            height: 220px;
            object-fit: cover;
        }

        .card-content {
            padding: 20px;
        }

        .card-content h3 {
            margin-bottom: 10px;
            font-size: 20px;
            color: #111;
        }

        .card-content p {
            font-size: 14px;
            color: #555;
            margin-bottom: 15px;
        }

        .card-btn {
            display: inline-block;
            padding: 8px 16px;
            background: #FF6A00;
            
            color: #fff;
            text-decoration: none;
            border-radius: 6px;
            font-size: 14px;
        }

        .card-btn:hover {
            background: #e65c00;
        } */
        .product-gap {
            margin-top: 75px;
        }

        .icon-circle {
            width: 45px;
            height: 45px;
            background: #3DAE4C;
            color: #fff;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            margin-right: 12px;
            font-weight: bold;
        }

        .feature-item {
            display: flex;
            align-items: center;
        }

        .app-box {
            background: #f1f1f1;
            padding: 8px 12px;
            border-radius: 6px;
            font-size: 14px;
        }

        .btn-light-orange {
            background-color: #FF6A00;
            /* Light Orange */
            color: #fff;
            border: none;
            border-radius: 6px;
            font-weight: 500;
            transition: 0.3s ease;
        }

        .btn-light-orange:hover {

            /* Slightly Darker on Hover */
            color: #fff;
        }

        .product-box {
            box-shadow: rgba(60, 64, 67, 0.3) 0px 1px 2px 0px, rgba(60, 64, 67, 0.15) 0px 2px 6px 2px;
            padding: 30px;
            border-radius: 10px;
            margin-top: 30px;
            background-color: #ffffff;
        }

        .enquiry-detail-btn {
            border-radius: 10px;
            margin-top: 10px;
        }
    </style>

    <?php include ROOT_PATH . '/common/links.php'; ?>



</head>

<body>
    <!-- Pre Loader -->
    <!-- Breadcrumb Wrapper -->
    <?php include  ROOT_PATH . '/common/header.php'; ?>

    <div class="breadcrumb-wrapper"
        style="background-image: url('<?php echo BASE_URL . "images/image-banner/about.png"; ?>');">


        <div class="images-overlay"></div>
        <div class="container">
            <div class="row">
                <div class="col-md-12 ">
                    <div class="page-heading">
                        <h1>Primary Air Insulated Switchgear</h1>
                        <!-- <span class="line"></span> -->
                        <!-- <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiu tempor incididunt ut
                            labore et dolore magna aliqua.</p> -->
                    </div>
                    <div class="page-breadcrumb-inner">
                        <div class="page-breadcrumb">
                            <div class="breadcrumb-list">
                                <ul>
                                    <li><a href="<?php echo BASE_URL . 'index.php'; ?>">Home</a></li>
                                    <li><a href="<?php echo BASE_URL . 'power-system.php'; ?>">Power System</a></li>
                                    <li>Primary Air Insulated Switchgear</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>



    <section class="py-5 bg-light">
        <div class="container">
            <div class="row product-box ">

                <!-- LEFT IMAGE -->
                <div class="col-md-4 text-center">
                    <img src="<?php echo BASE_URL . 'images/power system/easyset_mv.jpg'; ?>" style="border-radius: 10px;" alt="EasySet MV">
                    <div><a href="<?php echo BASE_URL . 'contact.php'; ?>" class=" btn btn-light-orange px-4 enquiry-detail-btn">
                            Enquire Now
                        </a></div>
                </div>

                <!-- RIGHT CONTENT -->
                <div class="col-md-8">

                    <h2 class="fw-bold border-bottom pb-2">
                        EasySet MV
                    </h2>

                    <div class="row mt-3">

                        <!-- LEFT TEXT CONTENT -->
                        <div class="col-md-7">

                            <ul class="ps-3">
                                <li style="display: flex;">
                                    <div><i class="fas fa-check-circle"></i></div>
                                    <div> &nbsp;Compact foot-print, middle roll-on CB with ergonomic operation height</div>
                                </li>
                                <li><i class="fas fa-check-circle"></i> Easy Busbar access from Rear</li>
                                <li><i class="fas fa-check-circle"></i> VT operation independent to CB</li>
                                <li><i class="fas fa-check-circle"></i> Ready to connect with Digital Service Plans</li>
                            </ul>

                            <h5 class=" mt-4">Application</h5>

                            <div class="row mt-3">

                                <div class="col-6 mb-3" style="display: flex;">
                                    <div><i class="fas fa-check-circle"></i> </div>
                                    <div> &nbsp;Power Supply Companies</div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div> <i class="fas fa-check-circle"></i> Infrastructure</div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div><i class="fas fa-check-circle"></i> Industry</div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div><i class="fas fa-check-circle"></i> New Energy Landscape</div>
                                </div>

                            </div>

                        </div>

                        <!-- RIGHT FEATURE ICONS -->
                        <div class="col-md-5">

                            <div class="feature-item mb-3">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong>Sustainable:</strong><br>
                                    Compact design with lower <br>
                                    CO2 emission
                                </div>
                            </div>

                            <div class="feature-item mb-3">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong>Easy & Safer <br> Operations</strong>
                                </div>
                            </div>

                            <div class="feature-item mb-3">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong>Rating:</strong><br>
                                    12kV,1250A
                                </div>
                            </div>

                            <div class="feature-item">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong>Compliance:</strong><br>
                                    IEC 62271-200,<br>
                                    RoHS, REACH
                                </div>
                            </div>

                        </div>

                    </div>

                </div>

            </div>

            <div class="row product-box ">

                <!-- LEFT IMAGE -->
                <div class="col-md-4 text-center">
                    <img src="<?php echo BASE_URL . 'images/power system/pix36.jpg'; ?>" style="border-radius: 10px;" alt="PIX36">
                    <div><a href="<?php echo BASE_URL . 'contact.php'; ?>" class=" btn btn-light-orange px-4 enquiry-detail-btn">
                            Enquire Now
                        </a></div>
                </div>

                <!-- RIGHT CONTENT -->
                <div class="col-md-8">

                    <h2 class="fw-bold border-bottom pb-2">
                        PIX36
                    </h2>

                    <div class="row mt-3">

                        <!-- LEFT TEXT CONTENT -->
                        <div class="col-md-7">


                            <ul style="list-style-type:disc">
                                <li style=" display:flex;">
                                    <div><i class="fa fa-check-circle"></i></div>
                                    <div>
                                        &nbsp;Floor roll-on CB with wide current rating capacity at 40 degree ambient
                                    </div>
                                </li>
                                <li><i class="fa fa-check-circle"></i> Easy access to all compartments</li>
                                <li><i class="fa fa-check-circle"></i> Enhanced operator safety with closed door operation</li>
                                <li><i class="fa fa-check-circle"></i> Ready to connect with Digital Service Plans</li>
                            </ul>
                            <h5 class=" mt-4">Application</h5>

                            <div class="row mt-3">

                                <div class="col-6 mb-3">
                                    <div><i class="fa fa-check-circle"></i> Power Plants</div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div> <i class="fa fa-check-circle"></i> Infrastructure</div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div><i class="fa fa-check-circle"></i> Industry</div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div><i class="fa fa-check-circle"></i> New Energy Landscape</div>
                                </div>

                            </div>

                        </div>

                        <!-- RIGHT FEATURE ICONS -->
                        <div class="col-md-5">

                            <div class="feature-item mb-3">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong> Simplicity & <br> Reliability:</strong><br> Mechanical and electrical <br> interlocks, Ease of CB operations
                                </div>
                            </div>

                            <div class="feature-item mb-3">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong>Design differentiation:</strong><br>Uniform width for all ratings
                                </div>
                            </div>

                            <div class="feature-item mb-3">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong>Rating:</strong><br>
                                    36kV,3150A,<br> 31.5kA/3Sec
                                </div>
                            </div>

                            <div class="feature-item">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong>Compliance:</strong><br>
                                    IEC 62271-200, <br> RoHS, REACH
                                </div>
                            </div>

                        </div>

                    </div>

                </div>

            </div>

            <div class="row product-box ">

                <!-- LEFT IMAGE -->
                <div class="col-md-4 text-center">
                    <img src="<?php echo BASE_URL . 'images/power system/pix_rof.jpg'; ?>" style="border-radius: 10px;" alt="PIX ROF">
                    <div><a href="<?php echo BASE_URL . 'contact.php'; ?>" class=" btn btn-light-orange px-4 enquiry-detail-btn">
                            Enquire Now
                        </a></div>
                </div>

                <!-- RIGHT CONTENT -->
                <div class="col-md-8">

                    <h2 class="fw-bold border-bottom pb-2">
                        PIX ROF
                    </h2>

                    <div class="row mt-3">

                        <!-- LEFT TEXT CONTENT -->
                        <div class="col-md-7">


                            <ul style="list-style-type:disc">
                                <li style=" display:flex;">
                                    <div><i class="fa fa-check-circle"></i></div>
                                    <div>
                                        &nbsp;Floor roll-on CB with wide current rating capacity at 50 degree ambient
                                    </div>
                                </li>
                                <li><i class="fa fa-check-circle"></i> Easy access to all compartments</li>
                                <li><i class="fa fa-check-circle"></i> Enhanced operator safety with closed door operation</li>
                                <li><i class="fa fa-check-circle"></i> Ready to connect with Digital Service Plans</li>
                            </ul>
                            <h5 class=" mt-4">Application</h5>

                            <div class="row mt-3">

                                <div class="col-6 mb-3">
                                    <div><i class="fa fa-check-circle"></i> Power Plants</div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div> <i class="fa fa-check-circle"></i> Infrastructure</div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div><i class="fa fa-check-circle"></i> Industry</div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div><i class="fa fa-check-circle"></i> New Energy Landscape</div>
                                </div>

                            </div>

                        </div>

                        <!-- RIGHT FEATURE ICONS -->
                        <div class="col-md-5">

                            <div class="feature-item mb-3">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong> Efficiency & Reliability:</strong><br>
                                    Lower CapEx & OpEx <br>optimization with higher <br>degree of operational safety
                                </div>
                            </div>

                            <div class="feature-item mb-3">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong>Simplicity:</strong><br>
                                    Easy operation for <br>service continuity
                                </div>
                            </div>

                            <div class="feature-item mb-3">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong>Rating:</strong><br>
                                    17.5kV,2500A,<br>
                                    31.5kA/3Sec
                                    12kV, 4000A,<br>
                                    40kA/3Sec
                                </div>
                            </div>

                            <div class="feature-item">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong>Compliance:</strong><br>IEC 62271-200,RoHS, REACH <br>Green proposition
                                </div>
                            </div>



                        </div>

                    </div>

                </div>

            </div>



        </div>

    </section>





    <?php include  ROOT_PATH . '/common/footer.php'; ?>
    <!-- Footer Wrapper End -->



    <?php include  ROOT_PATH . '/common/scripts.php'; ?>

</body>

</html>