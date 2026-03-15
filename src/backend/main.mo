import Array "mo:core/Array";
import List "mo:core/List";
import Map "mo:core/Map";
import Text "mo:core/Text";
import Time "mo:core/Time";
import Nat "mo:core/Nat";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import Iter "mo:core/Iter";
import Int "mo:core/Int";
import Principal "mo:core/Principal";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  // Department Type
  type Department = {
    id : Nat;
    nameEn : Text;
    nameHi : Text;
    building : Text;
    floor : Nat;
    roomNumbers : [Nat];
    gate : Text;
    isEmergency : Bool;
    isSatellite : Bool;
    satelliteLocation : ?Text;
    createdAt : Int;
  };

  module Department {
    public func compare(d1 : Department, d2 : Department) : Order.Order {
      Nat.compare(d1.id, d2.id);
    };
  };

  // Token Type
  type TokenStatus = { #waiting; #called; #served };

  type Token = {
    id : ?Nat;
    tokenNumber : Text;
    patientName : Text;
    patientAge : Nat;
    patientPhone : ?Text;
    departmentId : Nat;
    status : TokenStatus;
    timestamp : Int;
    estimatedWait : Int;
  };

  module Token {
    public func compare(t1 : Token, t2 : Token) : Order.Order {
      Int.compare(t1.timestamp, t2.timestamp);
    };
  };

  // User Profile Type
  public type UserProfile = {
    name : Text;
    role : Text;
    department : ?Nat;
  };

  var nextTokenId = 1;

  // Mutable state
  let tokensMap = Map.empty<Nat, Token>();
  let userProfiles = Map.empty<Principal, UserProfile>();

  // Access Control State
  let accessControlState = AccessControl.initState();

  // Custom Exceptions
  type TokenNotFound = {
    #TokenNotFound : Nat;
  };

  // Hardcoded Departments
  let departmentList : List.List<Department> = List.fromArray<Department>([
    {
      id = 1;
      nameEn = "General Medicine";
      nameHi = "जनरल मेडिसिन";
      building = "Main Building";
      floor = 1;
      roomNumbers = [101, 102];
      gate = "A";
      isEmergency = false;
      isSatellite = false;
      satelliteLocation = null;
      createdAt = Time.now();
    },
    {
      id = 2;
      nameEn = "General Surgery";
      nameHi = "जनरल सर्जरी";
      building = "Main Building";
      floor = 1;
      roomNumbers = [201, 202];
      gate = "B";
      isEmergency = false;
      isSatellite = false;
      satelliteLocation = null;
      createdAt = Time.now();
    },
    {
      id = 3;
      nameEn = "Pediatrics";
      nameHi = "बाल रोग";
      building = "Children's Wing";
      floor = 2;
      roomNumbers = [301, 302];
      gate = "C";
      isEmergency = false;
      isSatellite = false;
      satelliteLocation = null;
      createdAt = Time.now();
    },
    {
      id = 4;
      nameEn = "Orthopedics";
      nameHi = "हड्डी रोग";
      building = "Orthopedics Block";
      floor = 3;
      roomNumbers = [401, 402];
      gate = "D";
      isEmergency = false;
      isSatellite = false;
      satelliteLocation = null;
      createdAt = Time.now();
    },
    {
      id = 5;
      nameEn = "Ophthalmology";
      nameHi = "नेत्र विज्ञान";
      building = "Eye Care Center";
      floor = 2;
      roomNumbers = [501, 502];
      gate = "E";
      isEmergency = false;
      isSatellite = false;
      satelliteLocation = null;
      createdAt = Time.now();
    },
  ]);

  include MixinAuthorization(accessControlState);

  // User Profile Management
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Department Methods - Public, no auth required (guests allowed)
  public query ({ caller }) func getDepartments() : async [Department] {
    departmentList.toArray().sort();
  };

  // Token Methods - Patient-facing, no auth required (guests allowed)
  public shared ({ caller }) func registerPatient(
    name : Text,
    age : Nat,
    phone : ?Text,
    departmentId : Nat,
  ) : async Token {
    let department = departmentList.toArray().find(func(d) { d.id == departmentId });
    switch (department) {
      case (null) { Runtime.trap("Invalid department ID") };
      case (?d) {
        let deptTokens = tokensMap.toArray().filter(func((_, t)) { t.departmentId == departmentId and t.status == #waiting });
        let deptTokenCount = deptTokens.size() + 1;

        let newTokenId = nextTokenId;
        nextTokenId += 1;

        let newToken = {
          id = ?newTokenId;
          tokenNumber = d.id.toText() # "-" # deptTokenCount.toText();
          patientName = name;
          patientAge = age;
          patientPhone = phone;
          departmentId;
          status = #waiting;
          timestamp = Time.now();
          estimatedWait = 10 * 60 * 1000000000; // 10 minutes in nanoseconds
        };

        tokensMap.add(newTokenId, newToken);
        newToken;
      };
    };
  };

  // Admin-only function
  public shared ({ caller }) func updateTokenStatus(tokenId : Nat, newStatus : TokenStatus) : async Token {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can update token status");
    };

    switch (tokensMap.get(tokenId)) {
      case (null) { Runtime.trap("Token not found") };
      case (?token) {
        let updatedToken = { token with status = newStatus };
        tokensMap.add(tokenId, updatedToken);
        updatedToken;
      };
    };
  };

  // Public query - no auth required (guests allowed)
  public query ({ caller }) func getTokensByDepartment(departmentId : Nat) : async [Token] {
    tokensMap.values().toArray().filter(func(t) { t.departmentId == departmentId }).sort();
  };

  // Public query - no auth required (guests allowed)
  public query ({ caller }) func getToken(tokenId : Nat) : async Token {
    switch (tokensMap.get(tokenId)) {
      case (null) { Runtime.trap("Token not found") };
      case (?token) { token };
    };
  };

  // Public query - no auth required (guests allowed)
  public query ({ caller }) func getQueueStatus(departmentId : Nat) : async {
    currentToken : ?Text;
    queueLength : Nat;
    estimatedWait : Int;
  } {
    let waitingTokens = tokensMap.values().toArray().filter(func(t) { t.departmentId == departmentId and t.status == #waiting });

    let currentToken = waitingTokens.find(func(t) { true });
    {
      currentToken = switch (currentToken) { case (null) { null }; case (?t) { ?t.tokenNumber } };
      queueLength = waitingTokens.size();
      estimatedWait = if (waitingTokens.size() > 0) {
        10 * 60 * 1000000000 * waitingTokens.size(); // 10 minutes per token
      } else { 0 };
    };
  };

  // Admin-only function
  public shared ({ caller }) func resetDailyQueue() : async Text {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can reset queue");
    };
    tokensMap.clear();
    "Daily queue reset successfully!";
  };
};
