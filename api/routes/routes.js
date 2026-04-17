var fs = require("fs");
const { vehicle, package_iternary } = require("../models");
// File Paths
var dir = "./public";
if (!fs.existsSync(dir)) {
  fs.mkdirSync(dir);
}
var dir = "./public/uploads";
if (!fs.existsSync(dir)) {
  fs.mkdirSync(dir);
}

const path = require("path");
const multer = require("multer");
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "./public/uploads");
  },
  filename: function (req, file, cb) {
    cb(
      null,
      file.fieldname + "-" + Date.now() + path.extname(file.originalname),
    );
  },
});
const upload = multer({ storage: storage });

module.exports = (app) => {
  // Web
  //Middlware
  const auth = require("./../middlewares/auth.middelware");

  //Controllers
  const authController = require("./../controllers/web/auth.controller");
  const userController = require("./../controllers/web/user.controller");
  const helperController = require("./../controllers/web/helper.controller");
  const permissionController = require("./../controllers/web/permission.controller");
  const tourTypeController = require("./../controllers/web/tourtype.controller");
  const logsController = require("./../controllers/web/logs.controller");
  const branchManagementController = require("./../controllers/web/branchManagement.controller");
  const busTypeManagementController = require("./../controllers/web/busTypeManagement.controller");
  const tourManagementController = require("./../controllers/web/tourManagement.controller");
  const hotelManagementController = require("./../controllers/web/hotelManagement.controller");
  const citiesController = require("./../controllers/web/cities.controller");
  const bordingMaster = require("./../controllers/web/bordingMaster.controller");
  const instructionManagement = require("./../controllers/web/instruction.controller");
  const transactionType = require("./../controllers/web/transactionType.controller");
  const tour_route = require("./../controllers/web/tourRoute.controller");
  const tour_iternary = require("./../controllers/web/tourIternary.controller");
  const tourdates = require("./../controllers/web/tourDates.controller");
  const touraccount = require("./../controllers/web/tourAccount.controller");
  const pricingtype = require("./../controllers/web/pricingtype.controller");
  const tourrate = require("./../controllers/web/manageTourRate.controller");
  const tour_manager = require("./../controllers/web/tour_managers.controller");
  const cook = require("./../controllers/web/cook.controller");
  const state = require("./../controllers/web/state.controller");
  const seat_chart = require("./../controllers/web/seat_chart.controller");
  const booking_master = require("./../controllers/web/booking_master.controller");
  const vehicle = require("./../controllers/web/vehicle.controller");
  const meal_plan = require("./../controllers/web/meal_plan.controller");
  const package = require("./../controllers/web/package.controller");
  const enquiry = require("./../controllers/web/enquiry.controller");
  const package_booking = require("./../controllers/web/package_booking.controller");
  const package_image = require("./../controllers/web/package_image.controller");
  const da_sheet = require("./../controllers/web/da_sheet.controller");
  const termsAndCondition = require("./../controllers/web/termsAndConditions.controller");
  const destination_type = require("./../controllers/web/destination_type.controller");
  const tourPaymentData = require("./../controllers/web/tourPaymentData.controller");
  const packagePaymentData = require("./../controllers/web/packagePaymentData.controller");
  const ClientsData = require("./../controllers/web/clients_management.controller");
  const ReceiptNote = require("./../controllers/web/receipt_note.controller");
  const notificationsController = require("./../controllers/web/notifications.controller");

  // ---------------------- All Routes -------------------------------------//

  // Auth Routes
  app.post("/login", authController.login);
  app.get("/loggedin", auth.checkAuth(), authController.loggedin);
  app.post("/change-password", auth.checkAuth(), authController.changePassword);
  app.get("/logout", auth.checkAuth(), authController.logout);
  app.post("/forgot-password", authController.forgotPassword);
  app.post(
    "/impersonate",
    auth.checkPermission("user-impersonate"),
    authController.impersonate,
  );
  app.get("/refresh/token", auth.checkAuth(), authController.refreshToken);

  // User Routes
  app.post("/users", userController.findAll);
  app.post("/get-all-users-list", userController.findAllUsers);

  app.get("/users-list", userController.getAllUsers);
  app.get("/user/detail/:id", userController.findDetail);
  app.post(
    "/user/create",
    auth.checkPermission("user-create"),
    upload.single("logo"),
    userController.create,
  );
  app.get(
    "/user/edit/:id",
    auth.checkPermission("user-edit"),
    userController.findOne,
  );
  app.patch(
    "/user/update/:id",
    auth.checkPermission("user-edit"),
    upload.single("logo"),
    userController.update,
  );
  app.delete(
    "/user/delete/:id",
    auth.checkPermission("user-delete"),
    userController.delete,
  );
  app.get(
    "/user/getlastid",
    auth.checkPermission("user-list"),
    userController.getLastInsertedUserId,
  );

  app.get("/profile", auth.checkAuth(), userController.findProfile);
  app.get("/profile/edit", auth.checkAuth(), userController.findEditProfile);
  app.post(
    "/profile/update",
    auth.checkAuth(),
    upload.single("logo"),
    userController.updateProfile,
  );
  // Permission Routes
  app.get(
    "/role/permission/list",
    auth.checkPermission("permission-list"),
    permissionController.getRoles,
  );
  app.get(
    "/permissions/:roleId",
    auth.checkPermission("permission-list"),
    permissionController.getRolePermissions,
  );
  app.post(
    "/permission/add",
    auth.checkPermission("permission-assign"),
    permissionController.addPermission,
  );
  app.post(
    "/permission/add/all/:roleId",
    auth.checkPermission("permission-assign"),
    permissionController.addAllPermissions,
  );
  app.delete(
    "/permission/remove/all/:roleId",
    auth.checkPermission("permission-assign"),
    permissionController.removeAllPermissions,
  );
  app.delete(
    "/permission/remove/:roleId/:permissionId",
    auth.checkPermission("permission-assign"),
    permissionController.removePermission,
  );

  // List Routes
  app.get("/role/list", auth.checkAuth(), helperController.getRoles);

  // TourType Routes
  app.post(
    "/tourtypes",
    // auth.checkPermission("tourtype-list"),
    tourTypeController.findAll,
  );
  app.get("/tourtypes-list", tourTypeController.getAllDetails);
  app.get(
    "/tourtypes/detail/:id",
    auth.checkPermission("tourtype-list"),
    tourTypeController.findDetail,
  );
  app.post(
    "/tourtypes/create",
    auth.checkPermission("tourtype-create"),
    tourTypeController.create,
  );
  app.get(
    "/tourtypes/edit/:id",
    auth.checkPermission("tourtype-edit"),
    tourTypeController.findOne,
  );
  app.patch(
    "/tourtypes/update/:id",
    auth.checkPermission("tourtype-edit"),
    tourTypeController.update,
  );
  app.delete(
    "/tourtypes/delete/:id",
    auth.checkPermission("tourtype-delete"),
    tourTypeController.delete,
  );

  // Logs Routes

  app.post("/logs", auth.checkPermission("logs-list"), logsController.findAll);
  app.get("/logs-list", logsController.getAllDetails);
  app.get(
    "/logs/detail/:id",
    auth.checkPermission("logs-list"),
    logsController.findDetail,
  );
  app.post(
    "/logs/create",
    auth.checkPermission("logs-create"),
    logsController.create,
  );
  app.get(
    "/logs/edit/:id",
    auth.checkPermission("logs-edit"),
    logsController.findOne,
  );
  app.patch(
    "/logs/update/:id",
    auth.checkPermission("logs-edit"),
    logsController.update,
  );
  app.delete(
    "/logs/delete/:id",
    auth.checkPermission("logs-delete"),
    logsController.delete,
  );

  // branchManagement Routes

  app.post(
    "/branchmanagement",
    auth.checkPermission("branchManagement-list"),
    branchManagementController.findAll,
  );
  app.get("/branchmanagement-list", branchManagementController.getAllDetails);
  app.get(
    "/branchmanagement/detail/:id",
    auth.checkPermission("branchManagement-list"),
    branchManagementController.findDetail,
  );
  app.post(
    "/branchmanagement/create",
    auth.checkPermission("branchManagement-create"),
    branchManagementController.create,
  );
  app.get(
    "/branchmanagement/edit/:id",
    auth.checkPermission("branchManagement-edit"),
    branchManagementController.findOne,
  );
  app.patch(
    "/branchmanagement/update/:id",
    auth.checkPermission("branchManagement-edit"),
    branchManagementController.update,
  );
  app.delete(
    "/branchmanagement/delete/:id",
    auth.checkPermission("branchManagement-delete"),
    branchManagementController.delete,
  );
  app.post(
    "/branchmanagement/createbranchuser",
    auth.checkPermission("branchManagement-create"),
    branchManagementController.createbranchuser,
  );
  app.delete(
    "/branchmanagement/deletebranchuser/:id",
    auth.checkPermission("branchManagement-delete"),
    branchManagementController.deletebranchuser,
  );

  // bus type management Routes

  app.post(
    "/bustypeanagement",
    auth.checkPermission("busTravelManagement-list"),
    busTypeManagementController.findAllActiveData,
  );
  app.post(
    "/bustypeanagement-data",
    auth.checkPermission("busTravelManagement-list"),
    busTypeManagementController.findAll,
  );
  app.get("/bustypeanagement-list", busTypeManagementController.getAllDetails);
  app.get(
    "/bustypeanagement/detail/:id",
    auth.checkPermission("busTravelManagement-list"),
    busTypeManagementController.findDetail,
  );
  app.post(
    "/bustypeanagement/create",
    auth.checkPermission("busTravelManagement-create"),
    busTypeManagementController.create,
  );
  app.get(
    "/bustypeanagement/edit/:id",
    auth.checkPermission("busTravelManagement-edit"),
    busTypeManagementController.findOne,
  );
  app.patch(
    "/bustypeanagement/update/:id",
    auth.checkPermission("busTravelManagement-edit"),
    busTypeManagementController.update,
  );
  app.delete(
    "/bustypeanagement/delete/:id",
    auth.checkPermission("busTravelManagement-delete"),
    busTypeManagementController.delete,
  );

  // tour Management Routes

  app.post(
    "/tourmanagement",
    auth.checkPermission("tourManagement-list"),
    tourManagementController.findAll,
  );
  app.get("/tourmanagement-list", tourManagementController.getAllDetails);
  app.get(
    "/tourmanagement/detail/:tour_id",
    tourManagementController.findDetail,
  );
  app.post(
    "/tourmanagement/create",
    auth.checkPermission("tourManagement-create"),
    tourManagementController.create,
  );
  app.get(
    "/tourmanagement/edit/:tour_id",
    auth.checkPermission("tourManagement-edit"),
    tourManagementController.findOne,
  );
  app.post(
    "/tourmanagement/update/:tour_id",
    auth.checkPermission("tourManagement-edit"),
    tourManagementController.update,
  );
  app.delete(
    "/tourmanagement/delete/:tour_id",
    auth.checkPermission("tourManagement-delete"),
    tourManagementController.delete,
  );

  // hotel management Routes

  app.post(
    "/hotelmanagement",
    auth.checkPermission("hotelManagement-list"),
    hotelManagementController.findAll,
  );
  app.get("/hotelmanagement-list", hotelManagementController.getAllDetails);
  app.get(
    "/hotelmanagement/detail/:id",
    auth.checkPermission("hotelManagement-list"),
    hotelManagementController.findDetail,
  );
  app.post(
    "/hotelmanagement/create",
    auth.checkPermission("hotelManagement-create"),
    hotelManagementController.create,
  );
  app.get(
    "/hotelmanagement/edit/:id",
    auth.checkPermission("hotelManagement-edit"),
    hotelManagementController.findOne,
  );
  app.patch(
    "/hotelmanagement/update/:id",
    auth.checkPermission("hotelManagement-edit"),
    hotelManagementController.update,
  );
  app.delete(
    "/hotelmanagement/delete/:id",
    auth.checkPermission("hotelManagement-delete"),
    hotelManagementController.delete,
  );

  // cities Routes
  app.post(
    "/city",
    // auth.checkPermission("cities-list"),
    citiesController.findAll,
  );
  app.post(
    "/cityId",
    auth.checkPermission("cities-list"),
    citiesController.findAllData,
  );
  app.get("/city-list", citiesController.getAllDetails);
  app.get(
    "/city/detail/:id",
    auth.checkPermission("cities-list"),
    citiesController.findDetail,
  );
  app.post(
    "/city/create",
    auth.checkPermission("cities-create"),
    citiesController.create,
  );
  app.get(
    "/city/edit/:id",
    auth.checkPermission("cities-edit"),
    citiesController.findOne,
  );
  app.patch(
    "/city/update/:id",
    auth.checkPermission("cities-edit"),
    citiesController.update,
  );
  app.delete(
    "/city/delete/:id",
    auth.checkPermission("cities-delete"),
    citiesController.delete,
  );
  app.get(
    "/city/editid/:state_id",
    auth.checkPermission("cities-edit"),
    citiesController.findOneNo,
  );

  // state Routes
  app.post("/state", auth.checkPermission("state-list"), state.findAll);
  app.get("/state-list", state.getAllDetails);
  app.get(
    "/state/detail/:state_id",
    auth.checkPermission("state-list"),
    state.findDetail,
  );
  app.post("/state/create", auth.checkPermission("state-create"), state.create);
  app.get(
    "/state/edit/:state_id",
    auth.checkPermission("state-edit"),
    state.findOne,
  );
  app.patch(
    "/state/update/:state_id",
    auth.checkPermission("state-edit"),
    state.update,
  );
  app.delete(
    "/state/delete/:state_id",
    auth.checkPermission("state-delete"),
    state.delete,
  );

  // bordingMaster Routes
  app.post(
    "/boardingmaster",
    auth.checkPermission("boardingMaster-list"),
    bordingMaster.findAllactiveData,
  );
  app.post(
    "/boardingmaster-data",
    auth.checkPermission("boardingMaster-list"),
    bordingMaster.findAll,
  );
  app.get("/boardingmaster-list", bordingMaster.getAllDetails);
  app.get(
    "/boardingmaster/detail/:id",
    auth.checkPermission("boardingMaster-list"),
    bordingMaster.findDetail,
  );
  app.post(
    "/boardingmaster/create",
    auth.checkPermission("boardingMaster-create"),
    bordingMaster.create,
  );
  app.get(
    "/boardingmaster/edit/:id",
    auth.checkPermission("boardingMaster-edit"),
    bordingMaster.findOne,
  );
  app.patch(
    "/boardingmaster/update/:id",
    auth.checkPermission("boardingMaster-edit"),
    bordingMaster.update,
  );
  app.delete(
    "/boardingmaster/delete/:id",
    auth.checkPermission("boardingMaster-delete"),
    bordingMaster.delete,
  );

  // instruction Routes
  app.post(
    "/instruction",
    auth.checkPermission("instruction-list"),
    instructionManagement.findAll,
  );
  app.get("/instruction-list", instructionManagement.getAllDetails);
  app.get(
    "/instruction/detail/:id",
    auth.checkPermission("instruction-list"),
    instructionManagement.findDetail,
  );
  app.post(
    "/instruction/create",
    auth.checkPermission("instruction-create"),
    instructionManagement.create,
  );
  app.get(
    "/instruction/edit/:id",
    auth.checkPermission("instruction-edit"),
    instructionManagement.findOne,
  );
  app.patch(
    "/instruction/update/:id",
    auth.checkPermission("instruction-edit"),
    instructionManagement.update,
  );
  app.delete(
    "/instruction/delete/:id",
    auth.checkPermission("instruction-delete"),
    instructionManagement.delete,
  );

  // transactionType Routes
  app.post(
    "/transactiontype",
    auth.checkPermission("transactionType-list"),
    transactionType.findAllActiveData,
  );
  app.post(
    "/transactiontype-data",
    auth.checkPermission("transactionType-list"),
    transactionType.findAll,
  );
  app.get("/transactiontype-list", transactionType.getAllDetails);
  app.get(
    "/transactiontype/detail/:id",
    auth.checkPermission("transactionType-list"),
    transactionType.findDetail,
  );
  app.post(
    "/transactiontype/create",
    auth.checkPermission("transactionType-create"),
    transactionType.create,
  );
  app.get(
    "/transactiontype/edit/:id",
    auth.checkPermission("transactionType-edit"),
    transactionType.findOne,
  );
  app.patch(
    "/transactiontype/update/:id",
    auth.checkPermission("transactionType-edit"),
    transactionType.update,
  );
  app.delete(
    "/transactiontype/delete/:id",
    auth.checkPermission("transactionType-delete"),
    transactionType.delete,
  );

  // tour_route Routes
  app.post(
    "/tourroute",
    auth.checkPermission("tour_route"),
    tour_route.findAll,
  );
  app.get("/tourroute-list", tour_route.getAllDetails);
  app.get(
    "/tourroute/detail/:id",
    auth.checkPermission("tour_route"),
    tour_route.findDetail,
  );
  app.post(
    "/tourroute/create",
    auth.checkPermission("tour_route"),
    tour_route.create,
  );
  app.get(
    "/tourroute/edit/:id",
    auth.checkPermission("tour_route"),
    tour_route.findOne,
  );
  app.patch(
    "/tourroute/update/:id",
    auth.checkPermission("tour_route"),
    tour_route.update,
  );
  app.delete(
    "/tourroute/delete/:id",
    auth.checkPermission("tour_route"),
    tour_route.delete,
  );
  app.get(
    "/tourroute/:tour_id",
    auth.checkPermission("tour_route"),
    tour_route.findtourNo,
  );
  app.patch(
    "/tourroute-data/update/:tour_id",
    auth.checkPermission("tour_route"),
    tour_route.updateMultiple,
  );
  app.get(
    "/tour-route/:tour_id",
    auth.checkPermission("route_program"),
    tour_route.findAllTourRouteData,
  );

  // tour_iternary Routes
  app.post(
    "/touriternary",
    auth.checkPermission("tour_itinerary"),
    tour_iternary.findAll,
  );
  app.get("/touriternary-list", tour_iternary.getAllDetails);
  app.get(
    "/touriternary/detail/:id",
    auth.checkPermission("tour_itinerary"),
    tour_iternary.findDetail,
  );
  app.post(
    "/touriternary/create",
    auth.checkPermission("tour_itinerary"),
    tour_iternary.create,
  );
  app.get(
    "/touriternary/edit/:id",
    auth.checkPermission("tour_itinerary"),
    tour_iternary.findOne,
  );
  app.get(
    "/touriternary/:tour_id",
    auth.checkPermission("tour_itinerary"),
    tour_iternary.findtourItinerary,
  );
  app.patch(
    "/touriternary/update/:id",
    auth.checkPermission("tour_itinerary"),
    tour_iternary.update,
  );
  app.patch(
    "/touriternary/update/iternary/:tour_id",
    auth.checkPermission("tour_itinerary"),
    tour_iternary.updateMultiple,
  );
  app.delete(
    "/touriternary/delete/:id",
    auth.checkPermission("tour_itinerary"),
    tour_iternary.delete,
  );

  // tourdates Routes
  app.post("/tourdates", auth.checkPermission("tour_dates"), tourdates.findAll);
  app.get("/tourdates-list", tourdates.getAllDetails);
  app.get("/tourdates/detail/:id", tourdates.findDetail);
  app.post(
    "/tourdates/create",
    auth.checkPermission("tour_dates"),
    tourdates.create,
  );
  app.get(
    "/tourdates/edit/:id",
    auth.checkPermission("tour_dates"),
    tourdates.findOne,
  );
  app.patch(
    "/tourdates/update/:id",
    auth.checkPermission("tour_dates"),
    tourdates.update,
  );
  app.delete(
    "/tourdates/delete/:id",
    auth.checkPermission("tour_dates"),
    tourdates.delete,
  );
  app.get("/tourdates/:tour_id", tourdates.findtourDates);
  app.patch(
    "/update/date/:tour_id",
    auth.checkPermission("tour_dates"),
    tourdates.updateMultiple,
  );

  // touraccount Routes
  app.post(
    "/touraccount",
    auth.checkPermission("tour_account"),
    touraccount.findAll,
  );
  app.get("/touraccount-list", touraccount.getAllDetails);
  app.get(
    "/touraccount/detail/:id",
    auth.checkPermission("tour_account"),
    touraccount.findDetail,
  );
  app.post(
    "/touraccount/create",
    auth.checkPermission("tour_account"),
    touraccount.create,
  );
  app.get(
    "/touraccount/edit/:id",
    auth.checkPermission("tour_account"),
    touraccount.findOne,
  );
  app.patch(
    "/touraccount/update/:id",
    auth.checkPermission("tour_account"),
    touraccount.update,
  );
  app.delete(
    "/touraccount/delete/:id",
    auth.checkPermission("tour_account"),
    touraccount.delete,
  );
  app.get(
    "/touraccount/tour/:tour_date_id",
    auth.checkPermission("tour_account"),
    touraccount.findtour,
  );
  app.post(
    "/touraccount/createupdate",
    auth.checkPermission("tour_account"),
    touraccount.createUpdate,
  );
  // pricingtype Routes
  app.post(
    "/pricingtype",
    auth.checkPermission("pricingtype-list"),
    pricingtype.findAll,
  );
  app.post("/pricingtype-data", pricingtype.findAll);
  app.get("/pricingtype-list", pricingtype.getAllDetails);
  app.get(
    "/pricingtype/detail/:pricing_type_id",
    auth.checkPermission("pricingtype-list"),
    pricingtype.findDetail,
  );
  app.post(
    "/pricingtype/create",
    auth.checkPermission("pricingtype-create"),
    pricingtype.create,
  );
  app.get(
    "/pricingtype/edit/:pricing_type_id",
    auth.checkPermission("pricingtype-edit"),
    pricingtype.findOne,
  );
  app.patch(
    "/pricingtype/update/:pricing_type_id",
    auth.checkPermission("pricingtype-edit"),
    pricingtype.update,
  );
  app.delete(
    "/pricingtype/delete/:pricing_type_id",
    auth.checkPermission("pricingtype-delete"),
    pricingtype.delete,
  );

  // tourrate Routes
  app.post("/tourrate", auth.checkPermission("tour_rates"), tourrate.findAll);
  app.get("/tourrate-list", tourrate.getAllDetails);
  app.get("/tourrate/detail/:id", tourrate.findDetail);
  app.post("/tourrate/create", tourrate.create);
  app.get("/tourrate/edit/:id", tourrate.findOne);
  app.patch("/tourrate/update/:id", tourrate.update);
  app.delete("/tourrate/delete/:id", tourrate.delete);
  app.get("/tourrate/:tour_id", tourrate.findtourRates);
  app.patch("/update/rate/:tour_id", tourrate.updateMultiple);
  // tour_manager Routes
  app.post(
    "/tourmanager",
    auth.checkPermission("tour_manager-list"),
    tour_manager.findAll,
  );
  app.get("/tourmanager-list", tour_manager.getAllDetails);
  app.get(
    "/tourmanager/detail/:id",
    auth.checkPermission("tour_manager-list"),
    tour_manager.findDetail,
  );
  app.post(
    "/tourmanager/create",
    auth.checkPermission("tour_manager-create"),
    tour_manager.create,
  );
  app.get(
    "/tourmanager/edit/:id",
    auth.checkPermission("tour_manager-edit"),
    tour_manager.findOne,
  );
  app.patch(
    "/tourmanager/update/:id",
    auth.checkPermission("tour_manager-edit"),
    tour_manager.update,
  );
  app.delete(
    "/tourmanager/delete/:id",
    auth.checkPermission("tour_manager-delete"),
    tour_manager.delete,
  );
  app.post(
    "/tourmanager-status",
    auth.checkPermission("tour_manager-edit"),
    tour_manager.changeActiveUnactive,
  );
  app.post(
    "/active-tourmanager",
    auth.checkPermission("tour_manager-list"),
    tour_manager.findAllActivemanager,
  );

  // cook Routes
  app.post("/cook", auth.checkPermission("cook-list"), cook.findAll);
  app.get("/cook-list", cook.getAllDetails);
  app.get(
    "/cook/detail/:id",
    auth.checkPermission("cook-list"),
    cook.findDetail,
  );
  app.post("/cook/create", auth.checkPermission("cook-create"), cook.create);
  app.get("/cook/edit/:id", auth.checkPermission("cook-edit"), cook.findOne);
  app.patch("/cook/update/:id", auth.checkPermission("cook-edit"), cook.update);
  app.delete(
    "/cook/delete/:id",
    auth.checkPermission("cook-delete"),
    cook.delete,
  );
  app.post(
    "/cook-status",
    auth.checkPermission("cook-edit"),
    cook.changeActiveUnactive,
  );
  app.post(
    "/active-cooks",
    auth.checkPermission("cook-list"),
    cook.findAllActiveCook,
  );

  // seat_chart Routes

  app.post(
    "/seat_chart",
    auth.checkPermission("seat_chart"),
    seat_chart.findAll,
  );
  app.get("/seat_chart-list", seat_chart.getAllDetails);
  app.get(
    "/seat_chart/detail/:id",
    auth.checkPermission("seat_chart"),
    seat_chart.findDetail,
  );
  app.post(
    "/seat_chart/create",
    auth.checkPermission("seat_chart"),
    seat_chart.create,
  );
  app.get(
    "/seat_chart/edit/:id",
    auth.checkPermission("seat_chart"),
    seat_chart.findOne,
  );
  app.patch(
    "/seat_chart/update/:id",
    auth.checkPermission("seat_chart"),
    seat_chart.update,
  );
  app.delete(
    "/seat_chart/delete/:id",
    auth.checkPermission("seat_chart"),
    seat_chart.delete,
  );
  app.post(
    "/seat_chart/tour/:tour_date_id",
    auth.checkPermission("seat_chart"),
    seat_chart.tour_details,
  );
  app.post("/all=tour-booking-receipts", seat_chart.AllTourBookings);
  app.post("/hold-sheet", seat_chart.holdsheet);
  app.post("/release-sheet", seat_chart.releasesheet);
  app.get("/hold-sheet/:tour_date_id", seat_chart.getHoldSeats);

  app.get(
    "/tourmanagement/detail-by-date/:tour_date_id",
    seat_chart.getTourFullDetails,
  );

  app.post("/seat-lock", seat_chart.lockSeat);

  // 🔓 Unlock seat
  app.post("/seat-unlock", seat_chart.unlockSeat);

  // 📋 Get locked seats by tour_date_id
  app.get("/seat-lock/:id", seat_chart.getLockedSeats);

  // 🧹 Clean expired locks (cron/manual)
  app.delete("/seat-lock/cleanup", seat_chart.cleanExpiredLocks);

  // Booking_master Routes

  app.post("/booking_master", booking_master.findAll);
  app.get("/booking_master-list", booking_master.getAllDetails);
  app.get("/booking_master/detail/:id", booking_master.findDetail);
  app.post("/booking_master/create", booking_master.create);
  app.get("/booking_master/edit/:id", booking_master.findOne);
  app.get(
    "/booking_master/editno/:seat_no/:tour_date_id",
    booking_master.findOnebyNumber,
  );
  app.patch("/booking_master/update/:id", booking_master.update);
  app.delete("/booking_master/delete/:id", booking_master.delete);
  app.delete(
    "/booking_master/deletebooking/:seat_no/:tour_date_id",
    booking_master.deletebooking,
  );
  app.get("/booking_masterData/:tour_date_id", booking_master.findAllData);
  app.get(
    "/booking_masterSeatNoData/:seat_no/:tour_date_id",
    booking_master.findAllSeatNoData,
  );
  // Vehicle Routes
  app.post("/vehicle", auth.checkPermission("vehicle-list"), vehicle.findAll);
  app.get("/vehicle-list", vehicle.getAllDetails);
  app.get(
    "/vehicle/detail/:vehicle_id",
    auth.checkPermission("vehicle-list"),
    vehicle.findDetail,
  );
  app.post(
    "/vehicle/create",
    auth.checkPermission("vehicle-create"),
    vehicle.create,
  );
  app.get(
    "/vehicle/edit/:vehicle_id",
    auth.checkPermission("vehicle-edit"),
    vehicle.findOne,
  );
  app.patch(
    "/vehicle/update/:vehicle_id",
    auth.checkPermission("vehicle-edit"),
    vehicle.update,
  );
  app.delete(
    "/vehicle/delete/:vehicle_id",
    auth.checkPermission("vehicle-delete"),
    vehicle.delete,
  );

  // Meal-Plan Routes
  app.post(
    "/meal_plan",
    auth.checkPermission("meal_plan-list"),
    meal_plan.findAll,
  );
  app.get("/meal_plan-list", meal_plan.getAllDetails);
  app.get(
    "/meal_plan/detail/:meal_plan_id",
    auth.checkPermission("meal_plan-list"),
    meal_plan.findDetail,
  );
  app.post(
    "/meal_plan/create",
    auth.checkPermission("meal_plan-create"),
    meal_plan.create,
  );
  app.get(
    "/meal_plan/edit/:meal_plan_id",
    auth.checkPermission("meal_plan-edit"),
    meal_plan.findOne,
  );
  app.patch(
    "/meal_plan/update/:meal_plan_id",
    auth.checkPermission("meal_plan-edit"),
    meal_plan.update,
  );
  app.delete(
    "/meal_plan/delete/:meal_plan_id",
    auth.checkPermission("meal_plan-delete"),
    meal_plan.delete,
  );

  // package Routes
  app.post(
    "/package",
    // auth.checkPermission("package-list"),
    package.findAllActiveData,
  );
  app.post(
    "/package-data",
    auth.checkPermission("package-list"),
    package.findAll,
  );
  app.get("/package-list", package.getAllDetails);
  app.get(
    "/package/detail/:package_id",
    auth.checkPermission("package-list"),
    package.findDetail,
  );
  app.post(
    "/package/create",
    auth.checkPermission("package-create"),
    package.create,
  );
  app.get(
    "/package/edit/:package_id",
    auth.checkPermission("package-edit"),
    package.findOne,
  );
  app.post(
    "/package/update/:package_id",
    auth.checkPermission("package-edit"),
    package.update,
  );
  app.delete(
    "/package/delete/:package_id",
    auth.checkPermission("package-delete"),
    package.delete,
  );
  app.get(
    "/packageiternary/:package_id",
    auth.checkPermission("package-itinerary"),
    package.findItinerary,
  );
  app.patch(
    "/update/iternary/:package_id",
    auth.checkPermission("package-itinerary"),
    package.updateMultiple,
  );

  app.get(
    "/packagerate/:package_id",
    auth.checkPermission("package-rates"),
    package.findpackageRates,
  );
  app.patch(
    "/update/package-rate/:package_id",
    auth.checkPermission("package-rates"),
    package.updateMultipleRates,
  );

  // Enquiry Routes
  app.post("/enquiry", auth.checkPermission("enquiry-list"), enquiry.findAll);
  app.get("/enquiry-list", enquiry.getAllDetails);
  app.get(
    "/enquiry/detail/:enquiry_id",
    auth.checkPermission("enquiry-list"),
    enquiry.findDetail,
  );
  app.post(
    "/enquiry/create",
    // auth.checkPermission("enquiry-create"),
    enquiry.create,
  );
  app.get(
    "/enquiry/edit/:enquiry_id",
    auth.checkPermission("enquiry-edit"),
    enquiry.findOne,
  );
  app.patch(
    "/enquiry/update/:enquiry_id",
    auth.checkPermission("enquiry-edit"),
    enquiry.update,
  );
  app.delete(
    "/enquiry/delete/:enquiry_id",
    auth.checkPermission("enquiry-delete"),
    enquiry.delete,
  );
  app.patch("/enquiry/followup/:enquiry_id", enquiry.update_followup);
  app.post(
    "/dashboard-data",
    auth.checkPermission("dashboard"),
    enquiry.getRecentLeadsAndPendingFollowUps,
  );

  // Package-Booking Routes
  app.post(
    "/package_booking",
    auth.checkPermission("package_booking-list"),
    package_booking.findAll,
  );
  app.get("/package_booking-list", package_booking.getAllDetails);
  app.get(
    "/package_booking/detail/:package_booking_id",
    auth.checkPermission("view-package-booking"),
    package_booking.findDetail,
  );
  app.post(
    "/package_booking/create",
    auth.checkPermission("get-package-booking"),
    package_booking.create,
  );
  app.get(
    "/package_booking/edit/:package_booking_id",
    auth.checkPermission("edit-package-booking"),
    package_booking.findOne,
  );
  app.patch(
    "/package_booking/update/:package_booking_id",
    auth.checkPermission("edit-package-booking"),
    package_booking.update,
  );
  app.delete(
    "/package_booking/delete/:package_booking_id",
    auth.checkPermission("delete-package-booking"),
    package_booking.delete,
  );
  app.get(
    "/package_booking/passenger/:package_id",
    auth.checkPermission("package-report"),
    package_booking.getPassengersByPackageId,
  );

  // Package-Image Routes
  app.post(
    "/package_image",
    auth.checkPermission("package-image"),
    package_image.findAll,
  );
  app.get("/package_image-list", package_image.getAllDetails);
  app.get(
    "/package_image/detail/:package_image_id",
    auth.checkPermission("package-image"),
    package_image.findDetail,
  );
  app.post(
    "/package_image/create",
    auth.checkPermission("package-image"),
    package_image.create,
  );
  app.get(
    "/package_image/edit/:package_image_id",
    auth.checkPermission("package-image"),
    package_image.findOne,
  );
  app.patch(
    "/package_image/update/:package_image_id",
    auth.checkPermission("package-image"),
    package_image.update,
  );
  app.delete(
    "/package_image/delete/:package_image_id",
    auth.checkPermission("package-image"),
    package_image.delete,
  );

  // DA-Sheet Routes
  app.post(
    "/da_sheet",
    auth.checkPermission("da_sheet-view"),
    da_sheet.findAll,
  );
  app.get("/da_sheet-list", da_sheet.getAllDetails);
  app.get(
    "/da_sheet/detail/:sheet_id",
    auth.checkPermission("da_sheet-view"),
    da_sheet.findDetail,
  );
  app.post(
    "/da_sheet/create",
    auth.checkPermission("da_sheet-create", da_sheet.create),
  );
  app.get(
    "/da_sheet/edit/:sheet_id",
    auth.checkPermission("da_sheet-edit"),
    da_sheet.findOne,
  );
  app.patch(
    "/da_sheet/update/:sheet_id",
    auth.checkPermission("da_sheet-edit"),
    da_sheet.update,
  );
  app.delete(
    "/da_sheet/delete/:sheet_id",
    auth.checkPermission("da_sheet-delete"),
    da_sheet.delete,
  );
  app.post(
    "/da_sheet/createupdate",
    auth.checkPermission("da_sheet-create"),
    da_sheet.createUpdate,
  );
  app.post("/da_sheet/search", da_sheet.search);
  app.get("/da_sheet/fetch_branch/:user_id", da_sheet.fetchBranchName);

  // Terms and Conditions Route
  // instruction Routes
  app.post(
    "/terms/create",
    auth.checkPermission("terms-conditions-create"),
    termsAndCondition.create,
  );
  app.get(
    "/terms/detail/:id",
    auth.checkPermission("terms-conditions-list"),
    termsAndCondition.findDetail,
  );
  app.post(
    "/terms",
    auth.checkPermission("terms-conditions-list"),
    termsAndCondition.findAll,
  );
  app.get("/terms-list", termsAndCondition.getAllDetails);
  app.get(
    "/terms/edit/:id",
    auth.checkPermission("terms-conditions-edit"),
    termsAndCondition.findOne,
  );
  app.patch(
    "/terms/update/:id",
    auth.checkPermission("terms-conditions-edit"),
    termsAndCondition.update,
  );
  app.delete(
    "/terms/delete/:id",
    auth.checkPermission("terms-conditions-delete"),
    termsAndCondition.delete,
  );

  // Destination Type Routes
  app.post(
    "/destination-type",
    auth.checkPermission("destination-type-list"),
    destination_type.findAll,
  );
  app.get("/destination_type-list", destination_type.getAllDetails);
  app.get(
    "/destination-type/detail/:id",
    auth.checkPermission("destination-type-list"),
    destination_type.findDetail,
  );
  app.post(
    "/destination-type/create",
    auth.checkPermission("destination-type-create"),
    destination_type.create,
  );
  app.get(
    "/destination-type/edit/:id",
    auth.checkPermission("destination-type-edit"),
    destination_type.findOne,
  );
  app.patch(
    "/destination-type/update/:id",
    auth.checkPermission("destination-type-edit"),
    destination_type.update,
  );
  app.delete(
    "/destination-type/delete/:id",
    auth.checkPermission("destination-type-delete"),
    destination_type.delete,
  );

  //Tour Payment Data Routes
  app.get(
    "/tour-payment-data/:booking_data_id",
    auth.checkPermission("tour-receipt-management"),
    tourPaymentData.findAll,
  );
  app.get(
    "/tour-payment-data/edit/:id",
    // auth.checkPermission("tour-receipt-management"),
    tourPaymentData.findDetail,
  );

  app.delete(
    "/tour-payment-data/delete/:id",
    auth.checkPermission("tour-receipt-management"),
    tourPaymentData.delete,
  );
  app.post(
    "/tour-payment-data/createupdate",
    auth.checkPermission("tour-receipt-management"),
    tourPaymentData.createUpdate,
  );

  //Package Payment Data Routes
  app.get(
    "/package-payment-data/:booking_data_id",
    auth.checkPermission("package-receipt-management"),
    packagePaymentData.findAll,
  );
  app.get(
    "/package-payment-data/edit/:package_booking_id ",
    auth.checkPermission("package-receipt-management"),
    packagePaymentData.findDetail,
  );

  app.delete(
    "/package-payment-data/delete/:package_booking_id ",
    auth.checkPermission("package-receipt-management"),
    packagePaymentData.delete,
  );
  app.post(
    "/package-payment-data/createupdate",
    auth.checkPermission("package-receipt-management"),
    packagePaymentData.createUpdate,
  );

  // client Management Routes
  app.post("/clients", ClientsData.findAll);
  app.get(
    "/clients/detail/:id",
    auth.checkPermission("clients-view"),
    ClientsData.findDetail,
  );
  app.delete(
    "/client/delete/:id",
    auth.checkPermission("clients-delete"),
    ClientsData.delete,
  );

  app.post(
    "/receiptnote",
    auth.checkPermission("receipt-note"),
    ReceiptNote.findAll,
  );
  app.get("/receiptnote-list", ReceiptNote.getAllDetails);
  app.get(
    "/receiptnote/detail/:id",
    auth.checkPermission("receipt-note"),
    ReceiptNote.findDetail,
  );
  app.post(
    "/receiptnote/create",
    auth.checkPermission("receipt-note"),
    ReceiptNote.create,
  );
  app.get(
    "/receiptnote/edit/:id",
    auth.checkPermission("receipt-note"),
    ReceiptNote.findOne,
  );
  app.patch(
    "/receiptnote/update/:id",
    auth.checkPermission("receipt-note"),
    ReceiptNote.update,
  );
  app.delete(
    "/receiptnote/delete/:id",
    auth.checkPermission("receipt-note"),
    ReceiptNote.delete,
  );

  app.post("/notifications", notificationsController.findAll);
  app.get(
    "/notifications/unread",
    auth.checkAuth(),
    notificationsController.findUnread,
  );
  app.post("/notifications/subscribe", async (req, res) => {
    console.log(
      "Subscription route hit with body:",
      JSON.stringify(req.body).substring(0, 100),
    );
    try {
      const pushService = require("./../services/push.service");
      await pushService.subscribe(req.body);
      console.log("Subscription successfully processed on backend");
      res.status(201).json({ message: "Subscribed successfully" });
    } catch (err) {
      console.error("Route Subscribe Error:", err.message);
      res.status(500).json({ error: "Subscription failed" });
    }
  });
  app.patch(
    "/notifications/read/:id",
    auth.checkAuth(),
    notificationsController.markAsRead,
  );
  app.patch(
    "/notifications/read-all",
    auth.checkAuth(),
    notificationsController.markAllAsRead,
  );

  app.delete(
    "/notifications/delete/:id",
    notificationsController.deleteNotification,
  );

  // if no routes match
  app.get("*", function (req, res) {
    res.status(300).send({
      error: { message: "No Routes Found" },
    });
  });

  return app;
};
