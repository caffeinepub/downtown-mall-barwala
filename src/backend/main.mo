import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Text "mo:core/Text";
import Time "mo:core/Time";
import List "mo:core/List";
import Runtime "mo:core/Runtime";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  public type UserProfile = {
    name : Text;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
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

  type BookingInquiry = {
    id : Text;
    timestamp : Time.Time;
    name : Text;
    contactInfo : Text;
    preferredDateTime : Text;
    message : Text;
  };

  let inquiries = Map.empty<Text, BookingInquiry>();

  public shared ({ caller }) func submitInquiry(name : Text, contactInfo : Text, preferredDateTime : Text, message : Text) : async Text {
    let timestamp = Time.now();
    let id = "inquiry-" # timestamp.toText();

    let inquiry : BookingInquiry = {
      id;
      timestamp;
      name;
      contactInfo;
      preferredDateTime;
      message;
    };

    inquiries.add(id, inquiry);
    id;
  };

  public query ({ caller }) func getAllInquiries() : async [BookingInquiry] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can view inquiries");
    };

    let allInquiries = List.fromIter<BookingInquiry>(inquiries.values());
    allInquiries.toArray();
  };

  public query ({ caller }) func getInquiry(id : Text) : async ?BookingInquiry {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can view inquiries");
    };

    inquiries.get(id);
  };
};
