const config = require("../config/config.js");
var models = require("./index.js");
var bcrypt = require("bcryptjs");

var methods = {
  insertData: function () {
    const salt = bcrypt.genSaltSync(10, "a");

    // User
    var Users = models.user;
    Users.findOrCreate({
      where: { id: 1 },
      defaults: {
        id: 1,
        first_name: "Super",
        last_name: "Admin",
        username: "superadmin",
        email: "superadmin@gmail.com",
        password: bcrypt.hashSync("admin123", salt),
        is_active: 1,
        created_at: new Date(),
        updated_at: new Date(),
      },
    });

    Users.findOrCreate({
      where: { id: 2 },
      defaults: {
        id: 2,
        first_name: "Kaushal",
        last_name: "Sindhav",
        username: "kaushalsindhav",
        email: "kaushal@cronabit.com",
        password: bcrypt.hashSync("admin123", salt),
        is_active: 1,
        created_at: new Date(),
        updated_at: new Date(),
      },
    });

    // Role
    var Roles = models.role;
    Roles.findOrCreate({
      where: { id: 1 },
      defaults: {
        id: 1,
        name: "Super Admin",
        display_name: "Super Admin",
        created_at: new Date(),
        updated_at: new Date(),
      },
    });
    Roles.findOrCreate({
      where: { id: 2 },
      defaults: {
        id: 2,
        name: "Admin",
        display_name: "Admin",
        created_at: new Date(),
        updated_at: new Date(),
      },
    });
    Roles.findOrCreate({
      where: { id: 3 },
      defaults: {
        id: 3,
        name: "User",
        display_name: "User",
        created_at: new Date(),
        updated_at: new Date(),
      },
    });
    Roles.findOrCreate({
      where: { id: 4 },
      defaults: {
        id: 4,
        name: "Branch",
        display_name: "Branch",
        created_at: new Date(),
        updated_at: new Date(),
      },
    });
    Roles.findOrCreate({
      where: { id: 5 },
      defaults: {
        id: 5,
        name: "Agent",
        display_name: "Agent",
        created_at: new Date(),
        updated_at: new Date(),
      },
    });
    Roles.findOrCreate({
      where: { id: 6 },
      defaults: {
        id: 6,
        name: "Availability Viewer",
        display_name: "Availability",
        created_at: new Date(),
        updated_at: new Date(),
      },
    });

    // RoleUser
    var RoleUser = models.roleUser;

    RoleUser.findOrCreate({
      where: { user_id: 1, role_id: 1 },
      defaults: {
        user_id: 1,
        role_id: 1,
      },
    });
    RoleUser.findOrCreate({
      where: { user_id: 2, role_id: 1 },
      defaults: {
        user_id: 2,
        role_id: 1,
      },
    });

    // Module
    var Module = models.module;

    Module.findOrCreate({
      where: { id: 1 },
      defaults: {
        id: 1,
        name: "Users",
        display_name: "Manage Users",
        created_at: new Date(),
        updated_at: new Date(),
      },
    });
    Module.findOrCreate({
      where: { id: 2 },
      defaults: {
        id: 2,
        name: "Roles",
        display_name: "Manage Roles",
        created_at: new Date(),
        updated_at: new Date(),
      },
    });
    Module.findOrCreate({
      where: { id: 3 },
      defaults: {
        id: 3,
        name: "Permissions",
        display_name: "Manage Permissions",
        created_at: new Date(),
        updated_at: new Date(),
      },
    });
    Module.findOrCreate({
      where: { id: 4 },
      defaults: {
        id: 4,
        name: "Branch Management",
        display_name: "Branch Management",
        created_at: new Date(),
        updated_at: new Date(),
      },
    });
    Module.findOrCreate({
      where: { id: 5 },
      defaults: {
        id: 5,
        name: "State",
        display_name: "Manage State",
        created_at: new Date(),
        updated_at: new Date(),
      },
    });
    Module.findOrCreate({
      where: { id: 6 },
      defaults: {
        id: 6,
        name: "Cities",
        display_name: "Manage Cities",
        created_at: new Date(),
        updated_at: new Date(),
      },
    });
    Module.findOrCreate({
      where: { id: 7 },
      defaults: {
        id: 7,
        name: "TourType",
        display_name: "Manage TourType",
        created_at: new Date(),
        updated_at: new Date(),
      },
    });
    Module.findOrCreate({
      where: { id: 8 },
      defaults: {
        id: 8,
        name: "Pricing Type",
        display_name: "Manage Pricing Type",
        created_at: new Date(),
        updated_at: new Date(),
      },
    });
    Module.findOrCreate({
      where: { id: 9 },
      defaults: {
        id: 9,
        name: "Tour Manager",
        display_name: "Manage Tour Manager",
        created_at: new Date(),
        updated_at: new Date(),
      },
    });
    Module.findOrCreate({
      where: { id: 10 },
      defaults: {
        id: 10,
        name: "Cook",
        display_name: "Manage Cook",
        created_at: new Date(),
        updated_at: new Date(),
      },
    });
    Module.findOrCreate({
      where: { id: 11 },
      defaults: {
        id: 11,
        name: "Bus Travel Management",
        display_name: "Bus Travel Management",
        created_at: new Date(),
        updated_at: new Date(),
      },
    });
    Module.findOrCreate({
      where: { id: 12 },
      defaults: {
        id: 12,
        name: "Instruction Management",
        display_name: "Instruction Management",
        created_at: new Date(),
        updated_at: new Date(),
      },
    });
    Module.findOrCreate({
      where: { id: 13 },
      defaults: {
        id: 13,
        name: "Hotel Management",
        display_name: "Hotel Management",
        created_at: new Date(),
        updated_at: new Date(),
      },
    });
    Module.findOrCreate({
      where: { id: 14 },
      defaults: {
        id: 14,
        name: "Boarding Master",
        display_name: "Manage Borading Master",
        created_at: new Date(),
        updated_at: new Date(),
      },
    });
    Module.findOrCreate({
      where: { id: 15 },
      defaults: {
        id: 15,
        name: "Transaction Type",
        display_name: "Manage Transaction Type",
        created_at: new Date(),
        updated_at: new Date(),
      },
    });
    Module.findOrCreate({
      where: { id: 16 },
      defaults: {
        id: 16,
        name: "Tour Management",
        display_name: "Tour Management",
        created_at: new Date(),
        updated_at: new Date(),
      },
    });
    Module.findOrCreate({
      where: { id: 17 },
      defaults: {
        id: 17,
        name: "Vehicle",
        display_name: "Manage Vehicle",
        created_at: new Date(),
        updated_at: new Date(),
      },
    });
    Module.findOrCreate({
      where: { id: 18 },
      defaults: {
        id: 18,
        name: "Meal Plan",
        display_name: "Manage Meal Plan",
        created_at: new Date(),
        updated_at: new Date(),
      },
    });
    Module.findOrCreate({
      where: { id: 19 },
      defaults: {
        id: 19,
        name: "Terms and conditions",
        display_name: "Manage Terms and conditions",
        created_at: new Date(),
        updated_at: new Date(),
      },
    });
    Module.findOrCreate({
      where: { id: 20 },
      defaults: {
        id: 20,
        name: "Destination Type",
        display_name: "Manage Destination Type",
        created_at: new Date(),
        updated_at: new Date(),
      },
    });
    Module.findOrCreate({
      where: { id: 21 },
      defaults: {
        id: 21,
        name: "Package",
        display_name: "Manage Package",
        created_at: new Date(),
        updated_at: new Date(),
      },
    });
    Module.findOrCreate({
      where: { id: 22 },
      defaults: {
        id: 22,
        name: "DA Sheet",
        display_name: "Manage DA Sheet",
        created_at: new Date(),
        updated_at: new Date(),
      },
    });
    Module.findOrCreate({
      where: { id: 23 },
      defaults: {
        id: 23,
        name: "Enquiry",
        display_name: "Manage Enquiry",
        created_at: new Date(),
        updated_at: new Date(),
      },
    });
    Module.findOrCreate({
      where: { id: 24 },
      defaults: {
        id: 24,
        name: "Clients Management",
        display_name: "Manage Clients Management",
        created_at: new Date(),
        updated_at: new Date(),
      },
    });
    Module.findOrCreate({
      where: { id: 25 },
      defaults: {
        id: 25,
        name: "Portal Management",
        display_name: "Manage Portal Management",
        created_at: new Date(),
        updated_at: new Date(),
      },
    });
    //---------------------- Permissions------------------------------------------//
    var permissionsArray = [
      // User Permissions
      {
        id: 1,
        name: "user-list",
        display_name: "List",
        module_name: "Users",
        module_id: 1,
      },
      {
        id: 2,
        name: "user-create",
        display_name: "Create",
        module_name: "Users",
        module_id: 1,
      },
      {
        id: 3,
        name: "user-edit",
        display_name: "Edit",
        module_name: "Users",
        module_id: 1,
      },
      {
        id: 4,
        name: "user-delete",
        display_name: "Delete",
        module_name: "Users",
        module_id: 1,
      },

      // Role Permissions
      {
        id: 5,
        name: "role-list",
        display_name: "List",
        module_name: "Roles",
        module_id: 2,
      },
      {
        id: 6,
        name: "role-create",
        display_name: "Create",
        module_name: "Roles",
        module_id: 2,
      },
      {
        id: 7,
        name: "role-edit",
        display_name: "Edit",
        module_name: "Roles",
        module_id: 2,
      },
      {
        id: 8,
        name: "role-delete",
        display_name: "Delete",
        module_name: "Roles",
        module_id: 2,
      },
      // Permission Permissions
      {
        id: 9,
        name: "permission-list",
        display_name: "List",
        module_name: "Permissions",
        module_id: 3,
      },
      {
        id: 10,
        name: "permission-assign",
        display_name: "Assign",
        module_name: "Permissions",
        module_id: 3,
      },

      // Branch Management Permissions

      {
        id: 11,
        name: "branchManagement-list",
        display_name: "List",
        module_name: "Branch Management",
        module_id: 4,
      },
      {
        id: 12,
        name: "branchManagement-create",
        display_name: "Create",
        module_name: "Branch Management",
        module_id: 4,
      },
      {
        id: 13,
        name: "branchManagement-edit",
        display_name: "Edit",
        module_name: "Branch Management",
        module_id: 4,
      },
      {
        id: 14,
        name: "branchManagement-delete",
        display_name: "Delete",
        module_name: "Branch Management",
        module_id: 4,
      },

      // state Permissions

      {
        id: 15,
        name: "state-list",
        display_name: "List",
        module_name: "State",
        module_id: 5,
      },
      {
        id: 16,
        name: "state-create",
        display_name: "Create",
        module_name: "State",
        module_id: 5,
      },

      {
        id: 17,
        name: "state-edit",
        display_name: "Edit",
        module_name: "State",
        module_id: 5,
      },
      {
        id: 18,
        name: "state-delete",
        display_name: "Delete",
        module_name: "State",
        module_id: 5,
      },

      // cities Permissions

      {
        id: 19,
        name: "cities-list",
        display_name: "List",
        module_name: "Cities",
        module_id: 6,
      },
      {
        id: 20,
        name: "cities-create",
        display_name: "Create",
        module_name: "Cities",
        module_id: 6,
      },
      {
        id: 21,
        name: "cities-edit",
        display_name: "Edit",
        module_name: "Cities",
        module_id: 6,
      },
      {
        id: 22,
        name: "cities-delete",
        display_name: "Delete",
        module_name: "Cities",
        module_id: 6,
      },

      // tour type Permissions

      {
        id: 23,
        name: "tourtype-list",
        display_name: "List",
        module_name: "TourType",
        module_id: 7,
      },
      {
        id: 24,
        name: "tourtype-create",
        display_name: "Create",
        module_name: "TourType",
        module_id: 7,
      },
      {
        id: 25,
        name: "tourtype-edit",
        display_name: "Edit",
        module_name: "TourType",
        module_id: 7,
      },
      {
        id: 26,
        name: "tourtype-delete",
        display_name: "Delete",
        module_name: "TourType",
        module_id: 7,
      },

      // pricingtype Permissions
      {
        id: 27,
        name: "pricingtype-list",
        display_name: "List",
        module_name: "Pricing Type",
        module_id: 8,
      },
      {
        id: 28,
        name: "pricingtype-create",
        display_name: "Create",
        module_name: "Pricing Type",
        module_id: 8,
      },
      {
        id: 29,
        name: "pricingtype-edit",
        display_name: "Edit",
        module_name: "Pricing Type",
        module_id: 8,
      },
      {
        id: 30,
        name: "pricingtype-delete",
        display_name: "Delete",
        module_name: "Pricing Type",
        module_id: 8,
      },

      // tour_manager Permissions

      {
        id: 31,
        name: "tour_manager-list",
        display_name: "List",
        module_name: "Tour Manager",
        module_id: 9,
      },
      {
        id: 32,
        name: "tour_manager-create",
        display_name: "Create",
        module_name: "Tour Manager",
        module_id: 9,
      },
      {
        id: 33,
        name: "tour_manager-edit",
        display_name: "Edit",
        module_name: "Tour Manager",
        module_id: 9,
      },
      {
        id: 34,
        name: "tour_manager-delete",
        display_name: "Delete",
        module_name: "Tour Manager",
        module_id: 9,
      },

      // cook Permissions

      {
        id: 35,
        name: "cook-list",
        display_name: "List",
        module_name: "Cook",
        module_id: 10,
      },
      {
        id: 36,
        name: "cook-create",
        display_name: "Create",
        module_name: "Cook",
        module_id: 10,
      },
      {
        id: 37,
        name: "cook-edit",
        display_name: "Edit",
        module_name: "Cook",
        module_id: 10,
      },
      {
        id: 38,
        name: "cook-delete",
        display_name: "Delete",
        module_name: "Cook",
        module_id: 10,
      },

      // Bus Travel Management Permission

      {
        id: 39,
        name: "busTravelManagement-list",
        display_name: "List",
        module_name: "Bus Travel Management",
        module_id: 11,
      },
      {
        id: 40,
        name: "busTravelManagement-create",
        display_name: "Create",
        module_name: "Bus Travel Management",
        module_id: 11,
      },
      {
        id: 41,
        name: "busTravelManagement-edit",
        display_name: "Edit",
        module_name: "Bus Travel Management",
        module_id: 11,
      },
      {
        id: 42,
        name: "busTravelManagement-delete",
        display_name: "Delete",
        module_name: "Bus Travel Management",
        module_id: 11,
      },

      // instruction Permissions

      {
        id: 43,
        name: "instruction-list",
        display_name: "List",
        module_name: "Instruction Management",
        module_id: 12,
      },
      {
        id: 44,
        name: "instruction-create",
        display_name: "Create",
        module_name: "Instruction Management",
        module_id: 12,
      },
      {
        id: 45,
        name: "instruction-edit",
        display_name: "Edit",
        module_name: "Instruction Management",
        module_id: 12,
      },
      {
        id: 46,
        name: "instruction-delete",
        display_name: "Delete",
        module_name: "Instruction Management",
        module_id: 12,
      },

      // Hotel Management

      {
        id: 47,
        name: "hotelManagement-create",
        display_name: "Create",
        module_name: "Hotel Management",
        module_id: 13,
      },
      {
        id: 48,
        name: "hotelManagement-list",
        display_name: "List",
        module_name: "Hotel Management",
        module_id: 13,
      },
      {
        id: 49,
        name: "hotelManagement-edit",
        display_name: "Edit",
        module_name: "Hotel Management",
        module_id: 13,
      },
      {
        id: 50,
        name: "hotelManagement-delete",
        display_name: "Delete",
        module_name: "Hotel Management",
        module_id: 13,
      },

      // BoardingMaster Permissions

      {
        id: 51,
        name: "boardingMaster-create",
        display_name: "create",
        module_name: "Boarding Master",
        module_id: 14,
      },
      {
        id: 52,
        name: "boardingMaster-list",
        display_name: "List",
        module_name: "Boarding Master",
        module_id: 14,
      },
      {
        id: 53,
        name: "boardingMaster-edit",
        display_name: "Edit",
        module_name: "Boarding Master",
        module_id: 14,
      },
      {
        id: 54,
        name: "boardingMaster-delete",
        display_name: "Delete",
        module_name: "Boarding Master",
        module_id: 14,
      },

      // TransactionType Permissions

      {
        id: 55,
        name: "transactionType-create",
        display_name: "create",
        module_name: "Transaction Type",
        module_id: 15,
      },
      {
        id: 56,
        name: "transactionType-list",
        display_name: "List",
        module_name: "Transaction Type",
        module_id: 15,
      },
      {
        id: 57,
        name: "transactionType-edit",
        display_name: "Edit",
        module_name: "Transaction Type",
        module_id: 15,
      },
      {
        id: 58,
        name: "transactionType-delete",
        display_name: "Delete",
        module_name: "Transaction Type",
        module_id: 15,
      },

      // Tour management Permission

      {
        id: 59,
        name: "tourManagement-create",
        display_name: "Create",
        module_name: "Tour Management",
        module_id: 16,
      },
      {
        id: 60,
        name: "tourManagement-list",
        display_name: "List",
        module_name: "Tour Management",
        module_id: 16,
      },
      {
        id: 61,
        name: "tourManagement-edit",
        display_name: "Edit",
        module_name: "Tour Management",
        module_id: 16,
      },
      {
        id: 62,
        name: "tourManagement-delete",
        display_name: "Delete",
        module_name: "Tour Management",
        module_id: 16,
      },
      {
        id: 63,
        name: "tm-report",
        display_name: "TM Report View",
        module_name: "Tour Management",
        module_id: 16,
      },
      {
        id: 64,
        name: "outstanding-view",
        display_name: "Outstanding View",
        module_name: "Tour Management",
        module_id: 16,
      },
      {
        id: 65,
        name: "tour-receipt-management",
        display_name: "Receipt Management",
        module_name: "Tour Management",
        module_id: 16,
      },
      {
        id: 66,
        name: "seat_chart",
        display_name: "Seat Chart",
        module_name: "Tour Management",
        module_id: 16,
      },
      {
        id: 67,
        name: "tour-passenger-list",
        display_name: "Tour Passenger List",
        module_name: "Tour Management",
        module_id: 16,
      },
      {
        id: 68,
        name: "tour_route",
        display_name: "Tour Route",
        module_name: "Tour Management",
        module_id: 16,
      },
      {
        id: 69,
        name: "route_program",
        display_name: "Route Program",
        module_name: "Tour Management",
        module_id: 16,
      },
      {
        id: 70,
        name: "hbtm",
        display_name: "Hotel Booking Confirmation for The Tour Manager",
        module_name: "Tour Management",
        module_id: 16,
      },
      {
        id: 71,
        name: "tour_account",
        display_name: "Tour Account",
        module_name: "Tour Management",
        module_id: 16,
      },
      {
        id: 72,
        name: "tour_itinerary",
        display_name: "Tour Itinerary",
        module_name: "Tour Management",
        module_id: 16,
      },
      {
        id: 73,
        name: "tour_dates",
        display_name: "Tour Dates",
        module_name: "Tour Management",
        module_id: 16,
      },
      {
        id: 74,
        name: "tour_rates",
        display_name: "Tour Rates",
        module_name: "Tour Management",
        module_id: 16,
      },

      //Vihicle Management

      {
        id: 75,
        name: "vehicle-list",
        display_name: "List",
        module_name: "Vehicle",
        module_id: 17,
      },
      {
        id: 76,
        name: "vehicle-create",
        display_name: "Create",
        module_name: "Vehicle",
        module_id: 17,
      },
      {
        id: 77,
        name: "vehicle-edit",
        display_name: "Edit",
        module_name: "Vehicle",
        module_id: 17,
      },
      {
        id: 78,
        name: "vehicle-delete",
        display_name: "Delete",
        module_name: "Vehicle",
        module_id: 17,
      },

      // MealPlan Management

      {
        id: 79,
        name: "meal_plan-list",
        display_name: "List",
        module_name: "Meal Plan",
        module_id: 18,
      },
      {
        id: 80,
        name: "meal_plan-create",
        display_name: "Create",
        module_name: "Meal Plan",
        module_id: 18,
      },
      {
        id: 81,
        name: "meal_plan-edit",
        display_name: "Edit",
        module_name: "Meal Plan",
        module_id: 18,
      },
      {
        id: 82,
        name: "meal_plan-delete",
        display_name: "Delete",
        module_name: "Meal Plan",
        module_id: 18,
      },

      //Terms & Conditions management

      {
        id: 83,
        name: "terms-conditions-list",
        display_name: "List",
        module_name: "Terms and conditions",
        module_id: 19,
      },
      {
        id: 84,
        name: "terms-conditions-create",
        display_name: "Create",
        module_name: "Terms and conditions",
        module_id: 19,
      },
      {
        id: 85,
        name: "terms-conditions-edit",
        display_name: "Edit",
        module_name: "Terms and conditions",
        module_id: 19,
      },
      {
        id: 86,
        name: "terms-conditions-delete",
        display_name: "Delete",
        module_name: "Terms and conditions",
        module_id: 19,
      },

      //package management

      {
        id: 87,
        name: "package-list",
        display_name: "List",
        module_name: "Package",
        module_id: 21,
      },
      {
        id: 88,
        name: "package-create",
        display_name: "Create",
        module_name: "Package",
        module_id: 21,
      },
      {
        id: 89,
        name: "package-edit",
        display_name: "Edit",
        module_name: "Package",
        module_id: 21,
      },
      {
        id: 90,
        name: "package-delete",
        display_name: "Delete",
        module_name: "Package",
        module_id: 21,
      },
      {
        id: 91,
        name: "package-itinerary",
        display_name: "Package Itinerary",
        module_name: "Package",
        module_id: 21,
      },
      {
        id: 92,
        name: "package-rates",
        display_name: "Package Rates",
        module_name: "Package",
        module_id: 21,
      },
      {
        id: 93,
        name: "package-image",
        display_name: "Package Image",
        module_name: "Package",
        module_id: 21,
      },
      {
        id: 94,
        name: "package-report",
        display_name: "Package Report",
        module_name: "Package",
        module_id: 21,
      },
      {
        id: 95,
        name: "package-receipt-management",
        display_name: "Receipt Management",
        module_name: "Package",
        module_id: 21,
      },
      {
        id: 96,
        name: "package-passenger-list",
        display_name: "Package Passenger List",
        module_name: "Package",
        module_id: 21,
      },
      {
        id: 97,
        name: "get-package-booking",
        display_name: "Get Package Booking",
        module_name: "Package",
        module_id: 21,
      },
      {
        id: 98,
        name: "view-package-booking",
        display_name: "View Package Booking Details",
        module_name: "Package",
        module_id: 21,
      },
      {
        id: 99,
        name: "edit-package-booking",
        display_name: "Edit Package Booking",
        module_name: "Package",
        module_id: 21,
      },
      {
        id: 100,
        name: "delete-package-booking",
        display_name: "Delete Package Booking",
        module_name: "Package",
        module_id: 21,
      },

      //Enquiry Management Permission

      {
        id: 101,
        name: "enquiry-list",
        display_name: "List",
        module_name: "Enquiry",
        module_id: 23,
      },
      {
        id: 102,
        name: "enquiry-create",
        display_name: "Create",
        module_name: "Enquiry",
        module_id: 23,
      },
      {
        id: 103,
        name: "enquiry-edit",
        display_name: "Edit",
        module_name: "Enquiry",
        module_id: 23,
      },
      {
        id: 104,
        name: "enquiry-delete",
        display_name: "Delete",
        module_name: "Enquiry",
        module_id: 23,
      },

      // da_sheet Permissions
      {
        id: 105,
        name: "da_sheet-view",
        display_name: "View",
        module_name: "DA Sheet",
        module_id: 22,
      },
      {
        id: 106,
        name: "da_sheet-create",
        display_name: "Create",
        module_name: "DA Sheet",
        module_id: 22,
      },
      {
        id: 107,
        name: "da_sheet-edit",
        display_name: "Edit",
        module_name: "DA Sheet",
        module_id: 22,
      },
      {
        id: 108,
        name: "da_sheet-delete",
        display_name: "Delete",
        module_name: "DA Sheet",
        module_id: 22,
      },

      // destination Type Permissions
      {
        id: 109,
        name: "destination-type-list",
        display_name: "List",
        module_name: "Destination Type",
        module_id: 20,
      },
      {
        id: 110,
        name: "destination-type-create",
        display_name: "Create",
        module_name: "Destination Type",
        module_id: 20,
      },
      {
        id: 111,
        name: "destination-type-edit",
        display_name: "Edit",
        module_name: "Destination Type",
        module_id: 20,
      },
      {
        id: 112,
        name: "destination-type-delete",
        display_name: "Delete",
        module_name: "Destination Type",
        module_id: 20,
      },
      {
        id: 113,
        name: "get-booking",
        display_name: "Get Tour Booking",
        module_name: "Tour Management",
        module_id: 16,
      },
      {
        id: 114,
        name: "clients-list",
        display_name: "List",
        module_name: "Clients Management",
        module_id: 24,
      },
      {
        id: 115,
        name: "clients-view",
        display_name: "View",
        module_name: "Clients Management",
        module_id: 24,
      },
      {
        id: 116,
        name: "clients-delete",
        display_name: "Delete",
        module_name: "Clients Management",
        module_id: 24,
      },
      {
        id: 117,
        name: "receipt-note",
        display_name: "Receipt Note",
        module_name: "Tour Management",
        module_id: 16,
      },

      {
        id: 118,
        name: "dashboard",
        display_name: "Dashboard",
        module_name: "Portal Management",
        module_id: 25,
      },
      {
        id: 119,
        name: "website-content",
        display_name: "Website Content",
        module_name: "Portal Management",
        module_id: 25,
      },
      {
        id: 120,
        name: "utility",
        display_name: "Utility",
        module_name: "Portal Management",
        module_id: 25,
      },
    ];

    //-------------------------for loop -------------------------------------------//
    var Permission = models.permission;
    permissionsArray.forEach((row) => {
      Permission.findOrCreate({
        where: { id: row.id },
        defaults: {
          id: row.id,
          name: row.name,
          display_name: row.display_name,
          module_name: row.module_name,
          module_id: row.module_id,
          created_at: new Date(),
          updated_at: new Date(),
        },
      });
    });

    // Assign Permission To Role
    var PermissionRole = models.permissionRole;
    permissionsArray.forEach((row) => {
      PermissionRole.findOrCreate({
        where: { permission_id: row.id, role_id: 1 },
        defaults: {
          permission_id: row.id,
          role_id: 1,
        },
      });
    });
  },
};

exports.data = methods;
