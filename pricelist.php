<?php include 'config.php'; ?>

<?php
// Define the base URL of your site (make sure it ends with a slash)

$page = basename($_SERVER['PHP_SELF'], ".php");

// Define banner images for each page
$banner_images = [
    'pricelist' => 'images/image-banner/pricelist.png'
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

    <title>Schneider Electric LV Switchgear Price List | Ramdas Power Innovations</title>
    <meta name="description" content="Download the latest Schneider Electric Low Voltage (LV) products price list from Ramdas Power Innovations. Stay updated with competitive product pricing.">
    <meta name="keywords" content="Schneider Electric price list, LV products pricelist, switchgear pricing Indore, download Schneider price list, Ramdas Power Innovations">

    <?php include ROOT_PATH . '/common/links.php'; ?>

</head>

<body>
    <!-- Pre Loader -->
   
    <!--  header top start  -->
    <?php include  ROOT_PATH . '/common/header.php'; ?>

    <!-- Breadcrumb Wrapper -->
    <div class="breadcrumb-wrapper" style="background-image: url('<?php echo BASE_URL . $banner_image; ?>');">
        <div class="images-overlay"></div>
        <div class="container">
            <div class="row">
                <div class="col-md-12">
                    <div class="page-heading">
                        <h1>Pricelist</h1>
                    </div>
                    <div class="page-breadcrumb-inner">
                        <div class="page-breadcrumb">
                            <div class="breadcrumb-list">
                                <ul>
                                    <li><a href="<?php echo BASE_URL . 'index.php'; ?>">Home</a></li>
                                    <li><a href="#">Pricelist</a></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <!-- About Us area -->

    <div class="container my-5 py-5">
        <div class="row">
            <div class="col-md-4 mb-4">
                <div class="card h-100">
                    <img src="<?php echo BASE_URL . 'pricelist/lv_products/lv_products_pricelist_Page_01.png'; ?>" class="card-img-top" alt="Card image">
                    <div class="card-body text-center">
                        <h5 class="card-title text-dark fw-bold mb-4 fs-1">LV Products Pricelist</h5>
                        <a href="<?php echo BASE_URL . 'pricelist/lv_products/lv_products_pricelist.pdf'; ?>" target="_blank" class="btn btn-success btn-lg">Download</a>

                    </div>



                </div>
            </div>
        </div>
    </div>



    <!-- Google Map Start -->

    <!-- CTA Wrapper Start -->


    <?php include  ROOT_PATH . '/common/footer.php'; ?>
    <!-- Footer Wrapper End -->


    <?php include  ROOT_PATH . '/common/scripts.php'; ?>

</body>


</html>