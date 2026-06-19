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

    <title>Digital Offering - Sensors</title>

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
                        <h1>Digital Offering - Sensors</h1>
                        <!-- <span class="line"></span> -->
                        <!-- <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiu tempor incididunt ut
                            labore et dolore magna aliqua.</p> -->
                    </div>
                    <div class="page-breadcrumb-inner">
                        <div class="page-breadcrumb">
                            <div class="breadcrumb-list">
                                <ul>
                                    <li><a href="<?php echo BASE_URL . 'index.php'; ?>">Home</a></li>
                                    <li><a href="<?php echo BASE_URL . 'power-products.php'; ?>">Power Products</a></li>
                                    <li> Digital Offering - Sensors</li>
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
                    <img src="<?php echo BASE_URL . 'images/power_products/digital_offering_sensors/th110.jpg'; ?>" style="border-radius: 10px;" alt="TH110">
                    <div><a href="<?php echo BASE_URL . 'contact.php'; ?>" class=" btn btn-light-orange px-4 enquiry-detail-btn">
                            Enquire Now
                        </a></div>
                </div>

                <!-- RIGHT CONTENT -->
                <div class="col-md-8">

                    <h2 class="fw-bold border-bottom pb-2">
                        TH110 (Thermal Sensor)
                    </h2>

                    <div class="row mt-3">

                        <!-- LEFT TEXT CONTENT -->
                        <div class="col-md-7">

                            <ul class="ps-3">
                                <li style="display:flex;">
                                    <div><i class="fas fa-check-circle"></i></div>
                                    <div>&nbsp;Self-powered by network current for hassle-free operation</div>
                                </li>
                                <li style="display:flex;">
                                    <div><i class="fas fa-check-circle"></i></div>
                                    <div>&nbsp;Sends accurate temperature data via Zigbee wireless for real-time monitoring</div>
                                </li>
                                <li style="display:flex;">
                                    <div><i class="fas fa-check-circle"></i></div>
                                    <div>&nbsp;Direct contact with connection point ensures precise thermal measurement.</div>
                                </li>
                            </ul>

                            <h5 class=" mt-4">Application</h5>

                            <div class="row mt-3">

                                <div class="col-6 mb-3">
                                    <div><i class="fas fa-check-circle"></i> Commercial Buildings</div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div> <i class="fas fa-check-circle"></i> Data Centers </div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div><i class="fas fa-check-circle"></i> Infrastructure Projects</div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div><i class="fas fa-check-circle"></i> Hotels</div>
                                </div>

                            </div>

                        </div>

                        <!-- RIGHT FEATURE ICONS -->
                        <div class="col-md-5">

                            <div class="feature-item mb-3" style="display:flex;">
                                <div class=" icon-circle">
                                    <i class="fa-solid fa-check"></i>
                                </div>
                                <div>
                                    <strong>Safe:</strong><br>
                                    Continuous thermal monitoring <br>
                                    reduces risk of overheating
                                </div>
                            </div>

                            <div class="feature-item mb-3">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong>Reliable:</strong><br>
                                    Prevents connection failures <br>
                                    and ensures servicecontinuity
                                </div>
                            </div>

                            <div class="feature-item mb-3">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong>Efficient:</strong><br>
                                    Minimizes downtime and <br>
                                    optimizes maintenance costs.
                                </div>
                            </div>

                        </div>

                    </div>

                </div>

            </div>

            <div class="row product-box ">

                <!-- LEFT IMAGE -->
                <div class="col-md-4 text-center">
                    <img src="<?php echo BASE_URL . 'images/power_products/digital_offering_sensors/cl_110.jpg'; ?>" style="border-radius: 10px;" alt="CL 110">
                    <div><a href="<?php echo BASE_URL . 'contact.php'; ?>" class=" btn btn-light-orange px-4 enquiry-detail-btn">
                            Enquire Now
                        </a></div>
                </div>

                <!-- RIGHT CONTENT -->
                <div class="col-md-8">

                    <h2 class="fw-bold border-bottom pb-2">
                        CL 110 (Climate Sensor)
                    </h2>

                    <div class="row mt-3">

                        <!-- LEFT TEXT CONTENT -->
                        <div class="col-md-7">


                            <ul style="list-style-type:disc">
                                <li style=" display:flex;">
                                    <div><i class="fa fa-check-circle"></i></div>
                                    <div>
                                        &nbsp;Wireless humidity sensor for MV and LV switchgear
                                    </div>
                                </li>
                                <li style=" display:flex;">
                                    <div><i class="fa fa-check-circle"></i></div>
                                    <div>
                                        &nbsp;Monitors humidity on de-energised surfaces for predictive maintenance
                                    </div>
                                </li>
                                <li style=" display:flex;">
                                    <div><i class="fa fa-check-circle"></i></div>
                                    <div>
                                        &nbsp;Integrates with EcoStruxure for intelligent condition-based monitoring.
                                    </div>
                                </li>
                            </ul>
                            <h5 class=" mt-4">Application</h5>

                            <div class="row mt-3">

                                <div class="col-6 mb-3">
                                    <div><i class="fa fa-check-circle"></i> Commercial Buildings </div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div> <i class="fa fa-check-circle"></i> Data Centers </div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div><i class="fa fa-check-circle"></i> Infrastructure Projects </div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div> <i class="fa fa-check-circle"></i> Hotels </div>
                                </div>

                            </div>

                        </div>

                        <!-- RIGHT FEATURE ICONS -->
                        <div class="col-md-5">

                            <div class="feature-item mb-3">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong> Safe:</strong><br>
                                    Reduces risk of deterioration <br> from moisture and pollution
                                </div>
                            </div>

                            <div class="feature-item mb-3">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong>Reliable:</strong><br>
                                    Ensures continuity of service <br>
                                    through proactive monitoring
                                </div>
                            </div>

                            <div class="feature-item">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong>Efficient:</strong><br>
                                    Optimizes maintenance costs <br> and minimizes downtime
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